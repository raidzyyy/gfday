function openLoveMessage() {
  const message = document.getElementById('message');
  const loveContainer = document.getElementById('love-container');
  const music = document.getElementById('loveMusic');
  const messageTextElement = document.querySelector('#message p');

  const originalMessage = `
    Sayangku,<br><br>
    Di hari spesial ini, aku ingin mengucapkan betapa beruntungnya aku memilikimu. Kamu adalah sumber kebahagiaanku dan alasan di balik setiap senyumku. Bersamamu, hidup terasa lebih indah dan penuh makna. Kamu membawa keceriaan dalam setiap hariku, dan untuk itu, aku sangat berterima kasih.<br><br>
    Setiap momen yang kita lewati, dari yang sederhana hingga yang paling berkesan, semuanya adalah kenangan berharga yang akan selalu kusimpan. Terima kasih sudah menjadi pacar terbaik, teman terdekat, dan cintaku satu-satunya. Aku tak sabar menantikan petualangan kita selanjutnya.<br><br>
    Selamat Hari Girlfriend, Sayang. Aku mencintaimu, hari ini dan selamanya.<br><br>
    "A true girlfriend is not just a lover, but a best friend who never leaves your side."<br><br>
    Cintaku,<br>
    [raidsigmaboy]
  `.trim();

  if (message.classList.contains('shown')) return;

  messageTextElement.innerHTML = '';
  message.classList.add('shown');
  
  // Panggil fungsi typeWriter untuk memulai efek mengetik
  typeWriter(messageTextElement, originalMessage, 20);
  
  playLoveRain();
  addConfetti(message);

  try {
    music.play().catch(error => {
      console.error("Gagal memutar musik:", error);
      alert("Maaf, musik tidak dapat diputar. Silakan cek lokasi file dan formatnya.");
    });
  } catch (error) {
    console.error("Kesalahan saat mencoba memutar musik:", error);
    alert("Maaf, musik tidak dapat diputar. Periksa apakah tag <audio> sudah benar.");
  }
}

function typeWriter(element, text, speed) {
  let i = 0;
  const cleanedText = text.replace(/<br>/g, '|br|'); 
  
  function type() {
    if (i < cleanedText.length) {
      let char = cleanedText.charAt(i);
      
      if (char === '|') {
        if (cleanedText.substring(i, i + 4) === '|br|') {
          element.innerHTML += '<br>';
          i += 4;
        }
      } else {
        element.innerHTML += char;
        i++;
      }
      setTimeout(type, speed);
    } else {
      // Panggil launchConfetti() saat efek mengetik selesai
      launchConfetti();
    }
  }
  type();
}

function playLoveRain() {
  const container = document.getElementById('love-container');
  const emojis = ['❤️', '💕', '💖', '💘', '💝', '💗', '💞', '🎈', '🎉'];

  for (let i = 0; i < 60; i++) {
    const love = document.createElement('div');
    love.classList.add('love');
    love.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    love.style.left = Math.random() * 100 + 'vw';
    love.style.fontSize = 24 + Math.random() * 36 + 'px';
    love.style.animationDuration = (2 + Math.random() * 3) + 's';
    container.appendChild(love);
  }
}

function launchConfetti() {
  const duration = 4000;
  const animationEnd = Date.now() + duration;
  const colors = ['#ff4d88', '#ff66b2', '#ffd6e0', '#ffffff'];

  (function frame() {
    confetti({
      particleCount: 20,
      angle: Math.random() * 360,
      spread: 100,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      },
      colors: colors
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  })();
}

function addConfetti(element) {
  const confettiEmojis = ['✨', '💖', '🌸', '💫'];

  for (let i = 0; i < 20; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.textContent = confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)];
    
    const side = Math.floor(Math.random() * 4);
    if (side === 0) {
      confetti.style.top = `${Math.random() * 10}px`;
      confetti.style.left = `${Math.random() * 100}%`;
    } else if (side === 1) {
      confetti.style.bottom = `${Math.random() * 10}px`;
      confetti.style.left = `${Math.random() * 100}%`;
    } else if (side === 2) {
      confetti.style.top = `${Math.random() * 100}%`;
      confetti.style.left = `${Math.random() * 10}px`;
    } else {
      confetti.style.top = `${Math.random() * 100}%`;
      confetti.style.right = `${Math.random() * 10}px`;
    }
    
    confetti.style.transform = `scale(${0.5 + Math.random() * 0.5}) rotate(${Math.random() * 360}deg)`;
    element.appendChild(confetti);
  }
}