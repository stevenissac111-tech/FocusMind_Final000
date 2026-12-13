const sendTeacherMessage = async (e) => {
  e.preventDefault();
  const question = teacherInput.trim();
  if (!question || teacherBusy) return;

  const subject = teacherSubject || subjects[0] || 'General';
  const userMessage = { role: 'user', content: question };
  const next = [...teacherMessages, userMessage];

  setTeacherMessages(next);
  setTeacherInput('');
  setTeacherBusy(true);

  try {
    const gradeText = [data.profile?.stage, data.profile?.grade].filter(Boolean).join(' ');
    const response = await fetch('/api/teacher', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: next.slice(-12),
        subject,
        mode: teacherMode,
        language: ar ? 'Arabic' : 'English',
        grade: gradeText,
        level: data.profile?.level || '',
      }),
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(payload.error || 'Request failed');
    }

    setTeacherMessages((v) => [...v, { role: 'assistant', content: payload.answer }]);
  } catch (err) {
    setTeacherMessages((v) => [
      ...v,
      {
        role: 'assistant',
        content: t('teacherError') + (err?.message ? `\n(${err.message})` : ''),
      },
    ]);
  } finally {
    setTeacherBusy(false);
  }
};
