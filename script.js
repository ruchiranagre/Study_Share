let notes = [];

function uploadNote(){
  const title = document.getElementById('title').value;
  const file = document.getElementById('file').files[0];
  const category = document.getElementById('category').value;

  if(!title || !file){
    alert("Enter all fields");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e){
    const url = e.target.result;

    const note = {
      title: title,
      file: url,
      category: category
    };

    notes.push(note);
    renderNotes(notes);
  };

  reader.readAsDataURL(file);
}

function renderNotes(data){
  const container = document.getElementById('notesContainer');
  container.innerHTML = '';

  data.forEach(n => {
    container.innerHTML += `
    <div class="card">
      <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f">
      <h3>${n.title}</h3>
      <p>${n.category}</p>
      <button class="preview" onclick="openPreview('${n.file}')">Preview</button>
      <a href="${n.file}" download class="download">Download</a>
    </div>`;
  });
}

function openPreview(file){
  document.getElementById('pdfViewer').src = file + "#toolbar=1";
  document.getElementById('pdfModal').style.display = "flex";
}

function closeModal(){
  document.getElementById('pdfViewer').src = "";
  document.getElementById('pdfModal').style.display = "none";
}

document.getElementById('search').addEventListener('input', function(){
  const value = this.value.toLowerCase();
  const filtered = notes.filter(n => n.title.toLowerCase().includes(value));
  renderNotes(filtered);
});

function filterCategory(cat){
  if(cat === 'All'){
    renderNotes(notes);
    return;
  }

  const filtered = notes.filter(n => n.category === cat);
  renderNotes(filtered);
}