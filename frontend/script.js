const modal = document.getElementById('modal');
document.getElementById('openModal').onclick = () => modal.classList.remove('hidden');
document.getElementById('closeModal').onclick = () => modal.classList.add('hidden');

document.getElementById('process').onclick = async () => {
  const yt = document.getElementById('ytUrl').value;
  const statusDiv = document.getElementById('status');

  if (!yt) { alert("URL obrigatória"); return; }

  statusDiv.innerHTML = "Processando...";

  const form = new FormData();
  form.append("youtubeUrl", yt);

  const res = await fetch("http://localhost:4000/api/process", {
    method: "POST",
    body: form
  });
  const data = await res.json();

  const taskId = data.taskId;

  const check = setInterval(async () => {
    const r = await fetch("http://localhost:4000/api/status/" + taskId);
    const d = await r.json();

    if (d.ready) {
      clearInterval(check);
      let html = "<h3>Downloads:</h3>";
      if (d.files.score) html += `<a href="http://localhost:4000${d.files.score}" target="_blank">Partitura</a><br>`;
      if (d.files.lyrics) html += `<a href="http://localhost:4000${d.files.lyrics}" target="_blank">Letra</a><br>`;
      statusDiv.innerHTML = html;
    }
  }, 2000);
};
