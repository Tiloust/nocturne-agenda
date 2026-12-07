/* Import de planning (fusion sans ecraser) pour Nocturne. */
(() => {
  const say = m => { try { toast(m); } catch (e) { alert(m); } };
  const SUBJ = {
    dag: ['Systèmes politiques comparés (Dagicour)', '#8f1d38'],
    mac: ['Macroéconomie & pol. publiques (Gaches)', '#c9a461'],
    rod: ['Histoire des idées politiques (Rodier)', '#2f6d5c'],
    lai: ['Politique et laïcité (Landron)', '#2f5278'],
    ang: ['LV1 Anglais', '#734066'],
    esp: ['LV2 Espagnol', '#b5633b'],
    soc: ['Sociologie des organisations (Faye-Ropaul)', '#938573'],
    pub: ['Politiques publiques (Puisais)', '#6c1327']
  };
  // [date, matiere, debut, fin, titre, E = examen]
  const ROWS = [
    ['2026-12-07', 'dag', '09:00', '11:00', 'Pass 2 rappel actif : Thèmes 1 à 3 + tableaux comparatifs'],
    ['2026-12-07', 'rod', '14:00', '16:00', 'Pass 1 : Thèmes 3 & 4'],
    ['2026-12-07', 'pub', '16:30', '18:00', 'Pass 1 : Thèmes 5 & 6 (Pass 1 fini)'],
    ['2026-12-08', 'dag', '09:00', '11:00', 'Pass 2 rappel actif : Thèmes 4 à 6 + 2 plans de sujets'],
    ['2026-12-08', 'mac', '14:00', '16:00', 'Rédaction au propre du Plan Ministre (50/100) + QCM'],
    ['2026-12-08', 'soc', '16:30', '18:00', 'Pass 2 : refaire examen blanc + QCM Chap. 4 + Mintzberg'],
    ['2026-12-09', 'dag', '09:00', '11:30', 'Verrouillage final (dates, régimes, auteurs, 1 sujet blanc)'],
    ['2026-12-09', 'mac', '14:00', '15:30', 'Rappel actif : Fisher, BdP, obligations, 4 crises majeures'],
    ['2026-12-09', 'esp', '16:00', '17:00', 'Relecture cours / grammaire clé'],
    ['2026-12-10', 'dag', '08:00', '11:00', 'EXAM 1 : Systèmes politiques comparés (Salle de Conf 6)', 'E'],
    ['2026-12-10', 'mac', '14:00', '16:30', 'Verrouillage final : Plan Ministre + formules + 10 cas'],
    ['2026-12-11', 'mac', '08:00', '11:00', 'EXAM 2 : Macroéconomie (Salle de Conf 6)', 'E'],
    ['2026-12-11', 'rod', '14:00', '16:30', 'Pass 1 : Thèmes 5 & 6 (Pass 1 fini)'],
    ['2026-12-12', 'rod', '09:00', '11:30', 'Pass 2 rappel actif : Thèmes 1 à 3 + 2 plans transversaux'],
    ['2026-12-12', 'lai', '14:00', '15:30', 'Pass 2 : frise lois scolaires + 8 présidents + citations'],
    ['2026-12-12', 'pub', '16:00', '17:30', 'Pass 2 : Thèmes 1 à 3 (AEI)'],
    ['2026-12-12', 'ang', '17:30', '18:00', 'Révision LV1 Anglais'],
    ['2026-12-13', 'rod', '09:00', '11:30', 'Pass 2/3 : Thèmes 4 à 6 + fils rouges (Individu/Raison/Progrès/pharmakon)'],
    ['2026-12-13', 'soc', '14:00', '15:30', 'Pass 3 : tableaux (Taylor/Ford/Toyotisme, Likert/Blake, Maslow/Herzberg, Mintzberg)'],
    ['2026-12-13', 'esp', '16:00', '17:00', 'Vocabulaire & structures'],
    ['2026-12-14', 'rod', '08:00', '11:00', 'EXAM 3 : Histoire des idées politiques (Amphi 2)', 'E'],
    ['2026-12-14', 'lai', '14:00', '16:00', 'Pass 3 verrouillage final (quiz dates/lois/présidents/islam)'],
    ['2026-12-14', 'ang', '16:30', '17:30', 'Relecture fiches & connecteurs'],
    ['2026-12-15', 'lai', '08:00', '11:00', 'EXAM 4 : Politique et laïcité (Salle de Conf 6)', 'E'],
    ['2026-12-15', 'ang', '13:00', '15:00', 'EXAM 5 : LV1 Anglais (Salle 117)', 'E'],
    ['2026-12-15', 'soc', '16:00', '18:00', 'Verrouillage final'],
    ['2026-12-15', 'esp', '18:15', '19:00', 'Révision Espagnol'],
    ['2026-12-16', 'soc', '08:00', '11:00', 'EXAM 6 : Sociologie des organisations (Salle de Conf 6)', 'E'],
    ['2026-12-16', 'esp', '13:00', '15:00', 'EXAM 7 : LV2 Espagnol (Salle de Conf 5)', 'E'],
    ['2026-12-16', 'pub', '16:00', '19:00', 'Verrouillage final des 6 thèmes AEI (priorité Thèmes 4-6 + lois)'],
    ['2026-12-17', 'pub', '08:00', '11:00', 'EXAM 8 : Politiques publiques (Salle de Conf 6)', 'E']
  ];

  function buildPlan() {
    return {
      subjects: Object.keys(SUBJ).map(k => ({ id: 'sub_' + k, name: SUBJ[k][0], color: SUBJ[k][1], weeklyGoalHours: 0 })),
      tasks: ROWS.map((r, i) => ({
        id: 'plan_' + r[0].replace(/-/g, '') + '_' + String(i + 1).padStart(2, '0'),
        seriesId: null, occurrenceDate: null, title: r[4],
        subjectId: 'sub_' + r[1], subjectName: SUBJ[r[1]][0], subjectColor: SUBJ[r[1]][1],
        date: r[0], startTime: r[2], endTime: r[3],
        priority: r[5] === 'E' ? 'obligatoire' : 'important',
        kind: r[5] === 'E' ? 'evenement' : 'tache',
        completed: false, postponedCount: 0, isDeletedOverride: false
      }))
    };
  }

  function merge(d) {
    const tasks = Array.isArray(d) ? d : (d.tasks || []);
    const have = new Set(state.tasks.map(t => t.id));
    (d.subjects || []).forEach(s => {
      if (!state.subjects.some(x => x.id === s.id || String(x.name).toLowerCase() === String(s.name).toLowerCase())) state.subjects.push(s);
    });
    (d.series || []).forEach(s => { if (!state.series.some(x => x.id === s.id)) state.series.push(s); });
    let n = 0;
    tasks.forEach(t => { if (t && t.id && !have.has(t.id)) { state.tasks.push(t); have.add(t.id); n++; } });
    saveState();
    renderAll();
    say(n + ' activité(s) importée(s). Les doublons sont ignorés.');
  }

  function init() {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:60;display:flex;flex-direction:column;gap:6px;align-items:flex-end';
    const menu = document.createElement('div');
    menu.style.cssText = 'display:none;flex-direction:column;gap:6px;padding:10px;border-radius:12px;background:var(--bg-card-solid);border:1px solid var(--border-strong)';
    const mk = (label, fn, cls) => {
      const b = document.createElement('button');
      b.className = 'btn btn-sm ' + (cls || '');
      b.textContent = label;
      b.onclick = fn;
      return b;
    };
    const file = document.createElement('input');
    file.type = 'file'; file.accept = 'application/json,.json'; file.style.display = 'none';
    file.onchange = async () => {
      const f = file.files[0];
      if (!f) return;
      try { merge(JSON.parse(await f.text())); } catch (e) { say('Fichier JSON invalide.'); }
      file.value = ''; menu.style.display = 'none';
    };
    menu.append(
      mk('Planning partiels (7 au 17 déc.)', () => { merge(buildPlan()); menu.style.display = 'none'; }, 'btn-primary'),
      mk('Choisir un fichier JSON...', () => file.click())
    );
    const main = mk('Importer planning', () => { menu.style.display = menu.style.display === 'none' ? 'flex' : 'none'; }, 'btn-gold');
    wrap.append(menu, main, file);
    document.body.appendChild(wrap);
  }
  if (document.readyState === 'complete') init(); else window.addEventListener('load', init);
})();
