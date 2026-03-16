// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Did I drive you away?", time: 32 },
  { text: "I know what you'll say", time: 37 },
  { text: "You say, 'Oh, sing one we know'", time: 40 },
  { text: "But I promise you this", time: 53 },
  { text: "I'll always look out for you", time: 58 },
  { text: "Yeah, that's what I'll do", time: 66 },

  { text: "I say, oh", time: 72 },
  { text: "I say, oh", time: 82 },

  { text: "My heart is yours", time: 116 },
  { text: "It's you that I hold onto", time: 121 },
  { text: "Yeah, that's what I do", time: 129 },
  { text: "And I know I was wrong", time: 137 },
  { text: "But I won't let you down", time: 142 },
  { text: "Oh, yeah, I will, yeah, I will, yes, I will", time: 147 },

  { text: "I said, oh", time: 156 },
  { text: "I cry, oh", time: 166 },

  { text: "Yeah, I saw sparks", time: 176 },
  { text: "Yeah, I saw sparks", time: 181 },
  { text: "And I saw sparks", time: 185 },
  { text: "Yeah, I saw sparks", time: 191 },

  { text: "Sing it out", time: 197 },
  { text: "La-la-la-la, oh-oh", time: 198 },
  { text: "La-la-la-la, oh-oh", time: 204 },
  { text: "La-la-la-la, oh-oh", time: 208 },
  { text: "La-la-la-la, oh-oh", time: 212 }
]; 

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 100);

//funcion titulo
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation = "fadeOut 3s ease-in-out forwards";
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000);
}

setTimeout(ocultarTitulo, 216000);