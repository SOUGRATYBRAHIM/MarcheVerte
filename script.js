// AOS Animation Initialization 
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 800,
    once: true,
  });
}

document.addEventListener('DOMContentLoaded', () => {

  // Form Message System 
  const nameInput = document.getElementById('name-input');
  const messageInput = document.getElementById('message-input');
  const submitButton = document.getElementById('submit-message');
  const messagesDisplay = document.getElementById('messages-display');

  // Modal Elements 
  const modal = document.getElementById('successModal');
  if (!modal) {
    console.error("CRITICAL ERROR: Modal element 'successModal' not found! Check HTML ID.");
    return;
  }

  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.querySelector('.modal-content');
  const modalIcon = document.querySelector('.modal-icon');
  const modalText = modalContent.querySelector('p');
  const closeButton = document.querySelector('.close-button');

  const initialMessages = [
    { name: "طالب رقمي", text: "ذكرى المسيرة الخضراء هي تجديد للعهد بالوفاء لوطننا الغالي.", date: "2025/11/06" },
    { name: "شاب مغربي", text: "الوحدة الوطنية هي الأساس، ونحن جيل الغد سنحمل الراية بإبداعاتنا.", date: "2025/11/05" }
  ];

  function createMessageCard(message) {
    const card = document.createElement('div');
    card.classList.add('message-card');
    card.style.animationDelay = '0s';

    const messageText = document.createElement('p');
    messageText.textContent = message.text;

    const messageAuthor = document.createElement('small');
    messageAuthor.textContent = `${message.name}، ${message.date}`;

    card.appendChild(messageText);
    card.appendChild(messageAuthor);

    return card;
  }

  initialMessages.reverse().forEach((msg, index) => {
    const card = createMessageCard(msg);
    card.style.animationDelay = `${index * 0.1}s`;
    messagesDisplay.appendChild(card);
  });

  submitButton.addEventListener('click', (e) => {
    e.preventDefault();

    const visitorName = nameInput.value.trim();
    const messageText = messageInput.value.trim();

    if (!visitorName || !messageText) {
      showPopup('تنبيه!', 'المرجو إدخال الاسم والرسالة قبل الإرسال.', 'error');
      return;
    }

    const now = new Date();
    const dateString = `${now.getFullYear()}/${now.getMonth() + 1}/${now.getDate()}`;

    const newMessage = {
      name: visitorName,
      text: messageText,
      date: dateString
    };

    const card = createMessageCard(newMessage);
    messagesDisplay.prepend(card);

    showPopup(`شكراً لك يا ${visitorName}!`, 'تم استلام مشاركتك بنجاح، وستظل هذه الملحمة الوطنية خالدة.', 'success');

    nameInput.value = '';
    messageInput.value = '';
  });

  function showPopup(title, message, type) {
    modalTitle.textContent = title;
    modalText.textContent = message;

    modalIcon.classList.remove('fa-times-circle', 'fa-check-circle');

    if (type === 'error') {
      modalIcon.classList.add('fa-times-circle');
      modalIcon.style.color = '#c1272d';
      modalContent.style.borderColor = '#c1272d';
    } else {
      modalIcon.classList.add('fa-check-circle');
      modalIcon.style.color = '#006233';
      modalContent.style.borderColor = '#006233';
    }
    modal.style.display = 'flex';
  }

  if (closeButton) {
    closeButton.onclick = function () {
      modal.style.display = 'none';
    }
  }

  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  }

  //  Chatbot System 
  const mvToggle = document.getElementById('mv-toggle');
  const mvPanel = document.getElementById('mv-panel');
  const mvClose = document.getElementById('mv-close');
  const mvSendButton = document.getElementById('mv-send');
  const mvInput = document.getElementById('mv-input');
  const mvBody = document.getElementById('mv-body');
  const userAvatar = "https://cdn-icons-png.flaticon.com/512/4140/4140048.png";
  let isOpen = false;

  document.addEventListener('click', (e) => {
    if (isOpen && !e.target.closest('#mv-widget')) toggleChat(false);
  });
  mvToggle.addEventListener('click', () => toggleChat(true));
  mvClose.addEventListener('click', () => toggleChat(false));

  function toggleChat(open) {
    mvPanel.style.display = open ? 'block' : 'none';
    isOpen = open;
  }

  function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.className = `mv-message ${sender === 'user' ? 'mv-user' : 'mv-bot'}`;

    const avatar = document.createElement('img');
    avatar.className = 'mv-avatar';
    avatar.src = sender === 'bot' ? "https://cdn-icons-png.flaticon.com/512/4712/4712027.png" : userAvatar;

    const textDiv = document.createElement('div');
    textDiv.className = 'mv-text';
    textDiv.textContent = text;

    msg.appendChild(avatar);
    msg.appendChild(textDiv);
    mvBody.appendChild(msg);
    mvBody.scrollTop = mvBody.scrollHeight;
    return msg;
  }

  const knowledgeBase = {
    'المسيرة': 'المسيرة الخضراء انطلقت يوم 6 نونبر 1975، وكانت ملحمة سلمية لاسترجاع الأقاليم الجنوبية.',
    'lmasira': 'المسيرة الخضراء انطلقت يوم 6 نونبر 1975، وكانت ملحمة سلمية لاسترجاع الأقاليم الجنوبية.',
    'التاريخ': 'التاريخ الرسمي للمسيرة الخضراء هو 6 نونبر 1975.',
    'الحكم الذاتي': 'مقترح الحكم الذاتي هو المبادرة التي قدمها المغرب سنة 2007 كحل جدي وواقعي لإنهاء النزاع تحت السيادة المغربية.',
    'الملك': 'قائد المسيرة الخضراء هو المغفور له الملك الحسن الثاني طيب الله ثراه، أما الملك الحالي محمد السادس فيقود أوراش التنمية في الأقاليم الجنوبية.',
    'الجهة المنظمة': 'هذا الموقع أعد من طرف طلبة شعبة التطوير الرقمي في ISTA ASSAKA التابعة لـ OFPPT.',
    'السلام': 'المسيرة الخضراء تُعد أكبر مسيرة سلمية في التاريخ الحديث.',
    'من هو': 'نعم، أنا روبوت معلوماتي لتزويدك بالحقائق والتواريخ الأساسية حول المسيرة الخضراء.',
    'شكون انت': 'أنا روبوت معلوماتي لتزويدك بالحقائق والتواريخ الأساسية حول المسيرة الخضراء.',
    'tu es qui': 'أنا روبوت معلوماتي لتزويدك بالحقائق والتواريخ الأساسية حول المسيرة الخضراء.',
    'participants': 'شارك في المسيرة الخضراء 350 ألف مواطن مغربي ومواطنة مغربية.',
    'عدد المشاركين': 'شارك في المسيرة الخضراء 350 ألف مواطن مغربي ومواطنة مغربية.',
    'افتتاح القنصليات': 'افتتاح العديد من القنصليات في العيون والداخلة هو اعتراف دولي بمغربية الصحراء وبمبادرة الحكم الذاتي.',
    'المينورسو': 'هي بعثة الأمم المتحدة للاستفتاء في الصحراء الغربية، وتجدد ولايتها سنوياً، وقد أكدت قراراتها على واقعية وجدية مبادرة الحكم الذاتي.',
    'slm': 'وعليكم السلام ورحمة الله! مرحبا بك في الموقع. أنا روبوت المسيرة الخضراء، تحت إشراف طلبة ISTA ASSAKA. واش بغيتي تعرفي معلومات على التاريخ، المبادرة ديال الحكم الذاتي، ولا شكون حنا (الجهة المنظمة)؟',
    'salam': 'وعليكم السلام! مرحبا بك في الموقع. أنا روبوت المسيرة الخضراء، تحت إشراف طلبة ISTA ASSAKA. واش بغيتي تعرفي معلومات على التاريخ، المبادرة ديال الحكم الذاتي، ولا شكون حنا (الجهة المنظمة)؟',
    'bonjour': 'Bonjour! Je suis le Chatbot de la Marche Verte. Que souhaitez-vous savoir sur l\'histoire, l\'Initiative d\'Autonomie, ou l\'équipe (الجهة المنظمة)?',
    'marhaba': 'أهلاً وسهلاً بك! تفضل، أنا هنا لأقدم لك معلومات دقيقة حول القضية الوطنية بالدارجة أو الفرنسية.',
    ' marche': "La Marche Verte est une épopée pacifique lancée le **6 novembre 1975** par feu Sa Majesté le Roi Hassan II. Elle a mobilisé **350 000** citoyens marocains (رجال ونساء). كانت مسيرة سلمية واسترجاع للأقاليم الجنوبية من الاحتلال الإسباني.",
    'lhokm dati': "L'Initiative d'Autonomie est la proposition historique présentée par le Maroc en **2007** pour régler définitivement le conflit du Sahara. C'est la seule solution **sérieuse et réaliste (جدية وواقعية)** المدعومة دولياً، وكتضمن أن المنطقة غاتكون عندها صلاحيات واسعة تحت السيادة المغربية.",
    'sahara': "الصحراء مغربية وستبقى مغربية. أهم الأحداث الأخيرة هي **افتتاح القنصليات** ديال بزاف ديال الدول (أكثر من 25 قنصلية) في العيون والداخلة، وهادشي كيعزز الاعتراف الدولي بالسيادة ديالنا.",
    'ofppt': 'هذا الموقع أعد من طرف متدرب **شعبة التطوير الرقمي** في **ISTA ASSAKA** التابعة لـ **OFPPT**. الهدف ديالنا هو نشر المعلومات والمساهمة في تثمين القضية الوطنية .',
    'chkon nta': 'أنا روبوت معلوماتي متخصص في تاريخ المسيرة والقضية الوطنية، ما كنعرفش ندردش فمواضيع أخرى، لكن نقدر نعطيك إجابات غنية ومفصلة.',
    'الافتراضي': "معذرة، أنا متخصص فقط في المعلومات حول المسيرة الخضراء والقضية الوطنية. جرب تطرح سؤالك بكلمة مفتاحية مثل: **'الحكم الذاتي'**، **'تاريخ'**، **'الملك'** أو **'قنصلية'**.",
  };

  function sendMessage() {
    const message = mvInput.value.trim();
    if (!message) return;

    appendMessage('user', message);
    mvInput.value = '';

    const standardizedMessage = message.replace(/\s/g, '').toLowerCase();

    function getBotReply(msg) {
      for (const key in knowledgeBase) {
        const standardizedKey = key.replace(/\s/g, '').toLowerCase();

        if (msg.includes(standardizedKey)) {
          return knowledgeBase[key];
        }
      }
      return knowledgeBase['الافتراضي'];
    }

    const loadingMessage = appendMessage('bot', '... أبحث عن الجواب');

    setTimeout(() => {
      const replyText = getBotReply(standardizedMessage);
      loadingMessage.remove();
      appendMessage('bot', replyText);
    }, 800);
  }

  mvSendButton.addEventListener('click', sendMessage);
  mvInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  })

  //  Scroll to Top Button 
  const topButton = document.getElementById('scrollToTopBtn');

  if (topButton) {
    window.onscroll = function () {
      if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topButton.style.display = "block";
      } else {
        topButton.style.display = "none";
      }
    };

    topButton.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});