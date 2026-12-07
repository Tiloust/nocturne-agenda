import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { google } from "googleapis";
import { z } from "zod";
import { Readable } from "stream";

const DRIVE_FILENAME = "nocturne-agenda-data.json";

function getDriveClient() {
  const oauth2 = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  );
  oauth2.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
  return google.drive({ version: "v3", auth: oauth2 });
}

function emptyState() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    rival: { name: "Soren", intensity: "realiste" },
    subjects: [],
    tasks: [],
    series: [],
    weeklySnapshots: []
  };
}

async function readAgendaFromDrive() {
  const drive = getDriveClient();
  const list = await drive.files.list({
    q: `name='${DRIVE_FILENAME}' and trashed=false`,
    fields: "files(id, name)"
  });

  const file = list.data.files?.[0];
  if (!file) return { fileId: null, data: emptyState() };

  const res = await drive.files.get(
    { fileId: file.id, alt: "media" },
    { responseType: "json" }
  );
  return { fileId: file.id, data: { ...emptyState(), ...res.data } };
}

async function writeAgendaToDrive(fileId, data) {
  const drive = getDriveClient();
  data.updatedAt = new Date().toISOString();
  const media = {
    mimeType: "application/json",
    body: Readable.from([JSON.stringify(data, null, 2)])
  };

  if (fileId) {
    await drive.files.update({ fileId, media });
    return fileId;
  }
  const created = await drive.files.create({
    requestBody: { name: DRIVE_FILENAME, mimeType: "application/json" },
    media,
    fields: "id"
  });
  return created.data.id;
}

function durationHours(start, end) {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  const diff = eh * 60 + em - (sh * 60 + sm);
  return diff > 0 ? Math.round((diff / 60) * 100) / 100 : 0.5;
}

const server = new McpServer({
  name: "nocturne-agenda",
  version: "1.0.0"
});

// 1. Lire le planning d'une journée
server.tool(
  "get_day_schedule",
  "Récupère les tâches et séances programmées pour une date (YYYY-MM-DD).",
  { date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) },
  async ({ date }) => {
    const { data } = await readAgendaFromDrive();
    const dayTasks = data.tasks.filter(t => !t.isDeletedOverride && t.date === date);
    return {
      content: [{ type: "text", text: JSON.stringify({ date, tasks: dayTasks }, null, 2) }]
    };
  }
);

// 2. Lister les matières enregistrées
server.tool(
  "list_subjects",
  "Liste les matières enregistrées dans l'agenda.",
  {},
  async () => {
    const { data } = await readAgendaFromDrive();
    return {
      content: [{ type: "text", text: JSON.stringify(data.subjects, null, 2) }]
    };
  }
);

// 3. Ajouter une tâche (avec option d'enregistrer ou non la matière)
server.tool(
  "add_task",
  "Ajoute une tâche dans l'agenda Google Drive (peut enregistrer la matière si saveSubject=true).",
  {
    title: z.string(),
    subjectName: z.string().default("Libre"),
    saveSubject: z.boolean().default(false),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    startTime: z.string().default("09:00"),
    endTime: z.string().default("10:30"),
    priority: z.enum(["obligatoire", "important", "facultatif"]).default("important")
  },
  async ({ title, subjectName, saveSubject, date, startTime, endTime, priority }) => {
    const { fileId, data } = await readAgendaFromDrive();
    let subject = data.subjects.find(s => s.name.toLowerCase() === subjectName.toLowerCase());

    if (!subject && saveSubject && subjectName !== "Libre") {
      subject = {
        id: `sub_${Date.now().toString(36)}`,
        name: subjectName,
        color: "#8f1d38",
        weeklyGoalHours: 0
      };
      data.subjects.push(subject);
    }

    const task = {
      id: `tsk_${Date.now().toString(36)}`,
      seriesId: null,
      occurrenceDate: null,
      title,
      subjectId: subject?.id || null,
      subjectName,
      subjectColor: subject?.color || "#c9a461",
      date,
      startTime,
      endTime,
      priority,
      kind: "tache",
      completed: false,
      postponedCount: 0,
      isDeletedOverride: false
    };

    data.tasks.push(task);
    await writeAgendaToDrive(fileId, data);

    return {
      content: [{ type: "text", text: `Tâche ajoutée et synchronisée sur Drive : ${JSON.stringify(task)}` }]
    };
  }
);

// 4. Valider / décocher une tâche
server.tool(
  "toggle_task_completion",
  "Coche ou décoche une tâche existante par son ID.",
  { taskId: z.string(), completed: z.boolean() },
  async ({ taskId, completed }) => {
    const { fileId, data } = await readAgendaFromDrive();
    const target = data.tasks.find(t => t.id === taskId);
    if (!target) {
      return { content: [{ type: "text", text: `Tâche introuvable : ${taskId}` }] };
    }
    target.completed = completed;
    await writeAgendaToDrive(fileId, data);
    return {
      content: [{ type: "text", text: `Tâche « ${target.title} » marquée comme ${completed ? "terminée" : "non terminée"}.` }]
    };
  }
);

// 5. Obtenir le bilan réel d'une semaine (lundi -> dimanche)
server.tool(
  "get_weekly_bilan",
  "Calcule le bilan réel d'une semaine à partir de la date du lundi (YYYY-MM-DD).",
  { mondayISO: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) },
  async ({ mondayISO }) => {
    const { data } = await readAgendaFromDrive();
    const start = new Date(`${mondayISO}T12:00:00Z`);
    const end = new Date(start.getTime() + 6 * 86400000);
    const sundayISO = end.toISOString().slice(0, 10);

    const weekTasks = data.tasks.filter(
      t => !t.isDeletedOverride && t.date >= mondayISO && t.date <= sundayISO
    );

    let plannedHours = 0, doneHours = 0;
    for (const t of weekTasks) {
      const h = durationHours(t.startTime, t.endTime);
      plannedHours += h;
      if (t.completed) doneHours += h;
    }

    const pct = plannedHours > 0 ? Math.round((doneHours / plannedHours) * 100) : 0;
    return {
      content: [{
        type: "text",
        text: JSON.stringify({
          mondayISO,
          sundayISO,
          plannedHours,
          doneHours,
          completionPct: pct,
          completedTasks: weekTasks.filter(t => t.completed).length,
          unfinishedTasks: weekTasks.filter(t => !t.completed).map(t => ({
            id: t.id, title: t.title, subject: t.subjectName, date: t.date
          }))
        }, null, 2)
      }]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
