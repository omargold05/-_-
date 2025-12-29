// بيانات التحديات
const challenges = {
// في قسم logic داخل challenges
logic: [
    {
        id: 1,
        title: "لغز الأوزان",
        // ... البيانات الحالية للسؤال 1 ...
    },
    // === إضافة 15 سؤال منطق جديد بعد السؤال 1 === //
    {
        id: 6,
        title: "لغز العائلة",
        description: "رجل نظر إلى صورة وقال: 'أخي وأبي هما ابنا هذا الرجل'. فمن في الصورة؟",
        type: "multiple",
        options: [
            "أبيه",
            "جده",
            "ابن عمه",
            "هو نفسه"
        ],
        correctAnswer: 3,
        difficulty: "easy",
        points: 10,
        hint: "فكر في العلاقات العائلية من منظور المتكلم",
        solution: "الرجل في الصورة هو المتكلم نفسه، لأن أباه وأخاه هما بالتأكيد أبناء الرجل في الصورة"
    },
    {
        id: 7,
        title: "لغز الزجاج",
        description: "ما الشيء الذي يخترق الزجاج ولا يكسره؟",
        type: "multiple",
        options: [
            "الرصاصة",
            "الماء",
            "الضوء",
            "الهواء"
        ],
        correctAnswer: 2,
        difficulty: "easy",
        points: 8,
        hint: "شيء غير مادي",
        solution: "الضوء يخترق الزجاج دون أن يكسرها"
    },
    {
        id: 8,
        title: "لغز الأيام",
        description: "إذا كان اليوم بعد غدٍ هو أمس الخميس، فما اليوم؟",
        type: "multiple",
        options: [
            "الثلاثاء",
            "الأربعاء",
            "الخميس",
            "الجمعة"
        ],
        correctAnswer: 3,
        difficulty: "medium",
        points: 12,
        hint: "ارسم خط زمني",
        solution: "اليوم هو الجمعة: بعد غد الأحد ← أمس الخميس"
    },
    {
        id: 9,
        title: "المتناقض",
        description: "ما الشيء الذي كلما أخذت منه كبر؟",
        type: "multiple",
        options: [
            "الثقب",
            "الجبل",
            "البحر",
            "الكتاب"
        ],
        correctAnswer: 0,
        difficulty: "medium",
        points: 12,
        hint: "شيء غير ملموس",
        solution: "الثقب: كلما أخذت منه (أوسعته) كبر"
    },
    {
        id: 10,
        title: "اللغز الغير ملموس",
        description: "شيء يمكنك كسره دون لمسه، فما هو؟",
        type: "multiple",
        options: [
            "الزجاج",
            "الوعد",
            "الصمت",
            "السر"
        ],
        correctAnswer: 2,
        difficulty: "easy",
        points: 10,
        hint: "شيء يمكن كسره بالصوت",
        solution: "الصمت يمكن كسره بالكلام دون لمس"
    },
    {
        id: 11,
        title: "القطط والفئران",
        description: "إذا كان 5 قطط تمسك 5 فئران في 5 دقائق، فكم دقيقة تحتاج 100 قط لاصطياد 100 فأر؟",
        type: "multiple",
        options: [
            "5 دقائق",
            "10 دقائق",
            "20 دقائق",
            "100 دقيقة"
        ],
        correctAnswer: 0,
        difficulty: "hard",
        points: 18,
        hint: "كل قط يحتاج 5 دقائق لفأر واحد",
        solution: "5 دقائق: كل قط يمسك فأراً واحداً في 5 دقائق"
    },
    {
        id: 12,
        title: "العلاقات العائلية",
        description: "أخت خالك وليست خالتك، فمن تكون؟",
        type: "multiple",
        options: [
            "عمتك",
            "أمك",
            "ابنة خالك",
            "جدتك"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        points: 15,
        hint: "خالك هو أخو والدتك",
        solution: "أمك: لأن خالك هو أخو والدتك، وأخته هي والدتك"
    },
    {
        id: 13,
        title: "المتحرك الثابت",
        description: "شيء يتحرك حولك باستمرار لكنه لا يبتعد عن مكانه، ما هو؟",
        type: "multiple",
        options: [
            "الساعة",
            "الهواء",
            "الوقت",
            "الظل"
        ],
        correctAnswer: 0,
        difficulty: "easy",
        points: 10,
        hint: "شيء يدور في مكانه",
        solution: "عقرب الساعة: يتحرك حولك لكنه يبقى في مكانه"
    },
    {
        id: 14,
        title: "الأسنان التي لا تعض",
        description: "ما الشيء الذي يملك أسنان لكنه لا يعض؟",
        type: "multiple",
        options: [
            "الأسد",
            "المشط",
            "المنشار",
            "الثعبان"
        ],
        correctAnswer: 1,
        difficulty: "easy",
        points: 8,
        hint: "تستخدمه للشعر",
        solution: "المشط: له أسنان لكنه لا يعض"
    },
    {
        id: 15,
        title: "بيضة من سطح عالٍ",
        description: "إذا سقطت بيضة دجاجة من سطح مبنى ارتفاعه 20 متراً، لماذا لم تنكسر؟",
        type: "multiple",
        options: [
            "لأن الأرض كانت رملية",
            "لأن البيضة كانت مسلوقة",
            "لأن المبنى في القمر",
            "لأن البيضة لم تصل للأرض بعد"
        ],
        correctAnswer: 3,
        difficulty: "medium",
        points: 12,
        hint: "الزمن المنقضي",
        solution: "لأن البيضة لم تصل للأرض بعد، فهي لا تزال في طريقها للسقوط"
    },
    {
        id: 16,
        title: "العين العمياء",
        description: "ما هو الشيء الذي يمتلك عين واحدة ولكنه لا يرى؟",
        type: "multiple",
        options: [
            "الأعور",
            "الإبرة",
            "البطاطس",
            "الحجر"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        points: 12,
        hint: "شيء تستخدمه في الخياطة",
        solution: "الإبرة: لها عين (ثقب الإبرة) لكنها لا ترى"
    },
    {
        id: 17,
        title: "الشجرة المعقدة",
        description: "شجرة لها 12 غصناً، في كل غصن 30 ورقة، وفي كل ورقة 5 ثمار، فكم ثمرة في الشجرة؟",
        type: "multiple",
        options: [
            "1800 ثمرة",
            "0 ثمرة",
            "12 ثمرة",
            "لا يمكن معرفة"
        ],
        correctAnswer: 1,
        difficulty: "hard",
        points: 20,
        hint: "فكر خارج الصندوق",
        solution: "0 ثمرة: لأن الشجار لا تحمل ثماراً، الشجر هو الذي يحمل الثمار"
    },
    {
        id: 18,
        title: "البحر الجاف",
        description: "أين يمكنك أن تجد البحر بلا ماء؟",
        type: "multiple",
        options: [
            "في الصحراء",
            "على الخريطة",
            "في السماء",
            "في الأحلام"
        ],
        correctAnswer: 1,
        difficulty: "easy",
        points: 10,
        hint: "شيء ثنائي الأبعاد",
        solution: "على الخريطة: يمكنك رؤية البحر مرسوماً دون ماء"
    },
    {
        id: 19,
        title: "اللون المتغير",
        description: "ما الشيء الذي يكون لونه أسود عندما يكون نظيفاً، وأبيض عندما يكون متسخاً؟",
        type: "multiple",
        options: [
            "الثلج",
            "السبورة",
            "الليل",
            "الفحم"
        ],
        correctAnswer: 1,
        difficulty: "medium",
        points: 15,
        hint: "شيء يستخدم في التعليم",
        solution: "السبورة: سوداء نظيفة، وتصبح بيضاء عند الكتابة عليها بالطباشير"
    },
    {
        id: 20,
        title: "اللغز التشريحي",
        description: "شيء يملك رقبة بلا رأس، وذراعين بلا يدين، فما هو؟",
        type: "multiple",
        options: [
            "القميص",
            "الكرسي",
            "التمثال",
            "الجيتار"
        ],
        correctAnswer: 0,
        difficulty: "medium",
        points: 14,
        hint: "شيء تلبسه",
        solution: "القميص: له رقبة (جيب الرقبة) وذراعان (كمّان)"
    }
    ]
};

// حالة التطبيق
const AppState = {
    userPoints: parseInt(localStorage.getItem('userPoints')) || 0,
    streak: parseInt(localStorage.getItem('streak')) || 0,
    completedChallenges: JSON.parse(localStorage.getItem('completedChallenges')) || [],
    currentChallenge: null,
    selectedOption: null,
    timer: 150, // 2:30 دقيقة
    timerInterval: null,
    isChallengeCompleted: false
};

// تهيئة التطبيق
function initApp() {
    console.log('🧠 تهيئة عقل يانع...');
    
    // تحديث الواجهة
    updateUI();
    
    // تحميل تحدٍ عشوائي
    loadRandomChallenge();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
    
    // بدء المؤقت
    startTimer();
    
    showNotification('🎯 تم تحميل تحدٍ جديد! جاهز للبدء؟', 'info');
}

// تحديث الواجهة
function updateUI() {
    // تحديث النقاط
    document.getElementById('userPoints').textContent = `${AppState.userPoints} نقطة`;
    document.getElementById('streakCount').textContent = `${AppState.streak} يوم`;
    
    // تحديث الإحصائيات
    document.getElementById('activeUsers').textContent = '2,847';
    document.getElementById('totalChallenges').textContent = '1,258';
    document.getElementById('avgIQ').textContent = '+15%';
}

// تحميل تحدٍ عشوائي
function loadRandomChallenge() {
    // جمع جميع التحديات
    const allChallenges = [];
    Object.values(challenges).forEach(category => {
        allChallenges.push(...category);
    });
    
    // استبعاد التحديات المكتملة
    const availableChallenges = allChallenges.filter(challenge => 
        !AppState.completedChallenges.includes(challenge.id)
    );
    
    // إذا كانت جميع التحديات مكتملة، أعد تعيينها
    if (availableChallenges.length === 0) {
        AppState.completedChallenges = [];
        loadRandomChallenge();
        return;
    }
    
    // اختيار تحدٍ عشوائي
    const randomIndex = Math.floor(Math.random() * availableChallenges.length);
    AppState.currentChallenge = availableChallenges[randomIndex];
    
    // تحديث الواجهة
    displayChallenge();
}

// عرض التحدي
function displayChallenge() {
    if (!AppState.currentChallenge) return;
    
    const challenge = AppState.currentChallenge;
    
    // تحديث العنوان والنص
    document.getElementById('challengeTitle').textContent = challenge.title;
    document.getElementById('challengeText').textContent = challenge.description;
    
    // تحديث مستوى الصعوبة
    const difficultyBadge = document.querySelector('.difficulty-badge');
    difficultyBadge.textContent = getDifficultyText(challenge.difficulty);
    difficultyBadge.className = `difficulty-badge ${challenge.difficulty}`;
    
    // تحديث النقاط
    document.querySelector('.points-reward span').textContent = `+${challenge.points} نقطة`;
    
    // إعداد نوع الإجابة
    if (challenge.type === 'multiple') {
        document.getElementById('optionsContainer').style.display = 'grid';
        document.getElementById('answerContainer').style.display = 'none';
        
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';
        
        challenge.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.dataset.index = index;
            
            optionElement.innerHTML = `
                <span class="option-letter">${String.fromCharCode(1569 + index)}</span>
                <p>${option}</p>
            `;
            
            optionElement.addEventListener('click', () => selectOption(optionElement));
            optionsContainer.appendChild(optionElement);
        });
    } else {
        document.getElementById('optionsContainer').style.display = 'none';
        document.getElementById('answerContainer').style.display = 'block';
        document.getElementById('userAnswer').value = '';
    }
    
    // إخفاء النتائج
    document.getElementById('resultContainer').style.display = 'none';
    AppState.selectedOption = null;
    AppState.isChallengeCompleted = false;
    
    // إعادة تعيين التوقيت
    resetTimer();
}

// الحصول على نص الصعوبة
function getDifficultyText(difficulty) {
    const difficultyMap = {
        'easy': 'سهل',
        'medium': 'متوسط',
        'hard': 'صعب'
    };
    return difficultyMap[difficulty] || 'متوسط';
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // زر التحقق من الإجابة
    document.getElementById('checkBtn').addEventListener('click', checkAnswer);
    
    // زر التلميح
    document.querySelector('.hint-btn').addEventListener('click', showHint);
    
    // زر التخطي
    document.querySelector('.skip-btn').addEventListener('click', skipChallenge);
    
    // زر المناقشة
    document.querySelector('.discuss-btn').addEventListener('click', showDiscussion);
    
    // زر التالي في النتيجة الصحيحة
    document.querySelector('.next-btn')?.addEventListener('click', loadRandomChallenge);
    
    // زر إعادة المحاولة في النتيجة الخاطئة
    document.querySelector('.retry-btn')?.addEventListener('click', () => {
        document.getElementById('resultContainer').style.display = 'none';
    });
    
    // زر الحل الكامل
    document.querySelector('.solution-btn')?.addEventListener('click', showSolution);
    
    // زر الإرسال للإجابات المفتوحة
    document.getElementById('submitAnswerBtn')?.addEventListener('click', checkAnswer);
    
    // إدخال الإجابة المفتوحة (Enter)
    document.getElementById('userAnswer')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkAnswer();
    });
    
    // المرشحات في لوحة المتصدرين
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            // هنا يمكن تحديث لوحة المتصدرين حسب الفلتر
        });
    });
    
    // إغلاق النافذة المنبثقة
    document.querySelector('.close-modal')?.addEventListener('click', closeModal);
    document.querySelector('.cancel-btn')?.addEventListener('click', closeModal);
    document.querySelector('.confirm-btn')?.addEventListener('click', useHint);
    
    // انقر خارج النافذة المنبثقة لإغلاقها
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal();
        }
    });
}

// اختيار خيار
function selectOption(optionElement) {
    if (AppState.isChallengeCompleted) return;
    
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // تحديد الخيار الحالي
    optionElement.classList.add('selected');
    AppState.selectedOption = parseInt(optionElement.dataset.index);
}

// التحقق من الإجابة
function checkAnswer() {
    if (!AppState.currentChallenge) return;
    
    const challenge = AppState.currentChallenge;
    let isCorrect = false;
    
    if (challenge.type === 'multiple') {
        if (AppState.selectedOption === null) {
            showNotification('⚠️ الرجاء اختيار إجابة أولاً', 'warning');
            return;
        }
        
        isCorrect = AppState.selectedOption === challenge.correctAnswer;
        
        // عرض الخيارات الصحيحة والخاطئة
        document.querySelectorAll('.option').forEach((opt, index) => {
            if (index === challenge.correctAnswer) {
                opt.classList.add('correct');
            } else if (index === AppState.selectedOption && !isCorrect) {
                opt.classList.add('wrong');
            }
        });
    } else {
        const userAnswer = document.getElementById('userAnswer').value.trim().toLowerCase();
        const correctAnswer = challenge.correctAnswer.toLowerCase();
        
        isCorrect = userAnswer === correctAnswer;
        
        if (!isCorrect) {
            document.getElementById('userAnswer').style.borderColor = 'var(--danger)';
        }
    }
    
    // إيقاف المؤقت
    stopTimer();
    
    // عرض النتيجة
    showResult(isCorrect);
    
    // تحديث حالة التطبيق
    if (isCorrect) {
        handleCorrectAnswer();
    } else {
        handleWrongAnswer();
    }
    
    AppState.isChallengeCompleted = true;
}

// عرض النتيجة
function showResult(isCorrect) {
    const resultContainer = document.getElementById('resultContainer');
    const correctResult = document.getElementById('correctResult');
    const wrongResult = document.getElementById('wrongResult');
    
    resultContainer.style.display = 'block';
    
    if (isCorrect) {
        correctResult.style.display = 'block';
        wrongResult.style.display = 'none';
    } else {
        correctResult.style.display = 'none';
        wrongResult.style.display = 'block';
        
        // تحديث نص الحل
        const solutionText = document.querySelector('#wrongResult .result-message');
        solutionText.innerHTML = `الإجابة الصحيحة هي: <strong>${getCorrectAnswerText()}</strong>`;
    }
    
    // التمرير إلى النتيجة
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// الحصول على نص الإجابة الصحيحة
function getCorrectAnswerText() {
    const challenge = AppState.currentChallenge;
    
    if (challenge.type === 'multiple') {
        return challenge.options[challenge.correctAnswer];
    } else {
        return challenge.correctAnswer;
    }
}

// التعامل مع الإجابة الصحيحة
function handleCorrectAnswer() {
    const challenge = AppState.currentChallenge;
    
    // زيادة النقاط
    AppState.userPoints += challenge.points;
    AppState.streak += 1;
    
    // إضافة التحدي إلى المكتملة
    if (!AppState.completedChallenges.includes(challenge.id)) {
        AppState.completedChallenges.push(challenge.id);
    }
    
    // حفظ في localStorage
    saveProgress();
    
    // تحديث الواجهة
    updateUI();
    
    // عرض إشعار
    showNotification(`🎉 أحسنت! ربحت ${challenge.points} نقطة!`, 'success');
}

// التعامل مع الإجابة الخاطئة
function handleWrongAnswer() {
    // تقليل السلسلة
    AppState.streak = 0;
    
    // حفظ في localStorage
    saveProgress();
    
    // تحديث الواجهة
    updateUI();
    
    // عرض إشعار
    showNotification('🤔 حاول مرة أخرى! يمكنك تعلم من خطأك', 'warning');
}

// حفظ التقدم
function saveProgress() {
    localStorage.setItem('userPoints', AppState.userPoints.toString());
    localStorage.setItem('streak', AppState.streak.toString());
    localStorage.setItem('completedChallenges', JSON.stringify(AppState.completedChallenges));
}

// عرض التلميح
function showHint() {
    if (!AppState.currentChallenge || AppState.isChallengeCompleted) return;
    
    const hintModal = document.getElementById('hintModal');
    const hintText = document.getElementById('hintText');
    
    hintText.textContent = AppState.currentChallenge.hint;
    hintModal.style.display = 'flex';
}

// استخدام التلميح
function useHint() {
    // خصم نقاط للتلميح
    if (AppState.userPoints >= 5) {
        AppState.userPoints -= 5;
        saveProgress();
        updateUI();
        showNotification('💡 استخدمت تلميحًا (-5 نقاط)', 'info');
    } else {
        showNotification('⚠️ ليس لديك نقاط كافية للتلميح', 'warning');
    }
    
    closeModal();
}

// تخطي التحدي
function skipChallenge() {
    if (AppState.isChallengeCompleted) return;
    
    // تقليل السلسلة
    AppState.streak = 0;
    saveProgress();
    updateUI();
    
    // تحميل تحدٍ جديد
    loadRandomChallenge();
    
    showNotification('⏭️ تم تخطي التحدي', 'info');
}

// عرض المناقشة
function showDiscussion() {
    showNotification('💬 ميزة المناقشة قريباً!', 'info');
}

// عرض الحل الكامل
function showSolution() {
    if (!AppState.currentChallenge) return;
    
    alert(`الحل الكامل:\n\n${AppState.currentChallenge.solution}`);
}

// إغلاق النافذة المنبثقة
function closeModal() {
    document.getElementById('hintModal').style.display = 'none';
}

// بدء المؤقت
function startTimer() {
    stopTimer(); // تأكد من إيقاف أي مؤقت سابق
    
    AppState.timerInterval = setInterval(() => {
        AppState.timer--;
        
        const minutes = Math.floor(AppState.timer / 60);
        const seconds = AppState.timer % 60;
        
        document.getElementById('timer').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // تغيير اللون عند اقتراب الوقت من النفاد
        if (AppState.timer <= 30) {
            document.querySelector('.time-counter').style.background = 'rgba(255, 82, 82, 0.2)';
            document.querySelector('.time-counter').style.color = 'var(--danger)';
        }
        
        // انتهاء الوقت
        if (AppState.timer <= 0) {
            stopTimer();
            showNotification('⏰ انتهى الوقت! حاول مرة أخرى', 'error');
            checkAnswer(); // تحقق تلقائيًا
        }
    }, 1000);
}

// إيقاف المؤقت
function stopTimer() {
    if (AppState.timerInterval) {
        clearInterval(AppState.timerInterval);
        AppState.timerInterval = null;
    }
}

// إعادة تعيين المؤقت
function resetTimer() {
    stopTimer();
    AppState.timer = 150; // 2:30 دقيقة
    document.getElementById('timer').textContent = '02:30';
    document.querySelector('.time-counter').style.background = 'rgba(255, 107, 157, 0.1)';
    document.querySelector('.time-counter').style.color = 'var(--secondary)';
    startTimer();
}

// إظهار الإشعارات
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    // تعيين النص
    notificationText.textContent = message;
    
    // تعيين اللون حسب النوع
    let bgColor = 'var(--dark)';
    let icon = 'info-circle';
    
    switch (type) {
        case 'success':
            bgColor = 'var(--success)';
            icon = 'check-circle';
            break;
        case 'warning':
            bgColor = 'var(--warning)';
            icon = 'exclamation-triangle';
            break;
        case 'error':
            bgColor = 'var(--danger)';
            icon = 'exclamation-circle';
            break;
    }
    
    notification.querySelector('i').className = `fas fa-${icon}`;
    notification.style.background = bgColor;
    
    // إظهار الإشعار
    notification.classList.add('show');
    
    // إخفاء الإشعار بعد 5 ثوانٍ
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// تحديث شريط التقدم في الإحصائيات
function updateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width || '0%';
        const targetWidth = bar.getAttribute('data-width') || '65%';
        
        // إعادة تعيين للرسوم المتحركة
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 100);
    });
}

// تهيئة شريط التقدم
function initProgressBars() {
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.textContent;
        bar.style.width = width;
        bar.setAttribute('data-width', width);
        bar.textContent = '';
    });
}

// بدء التطبيق
window.addEventListener('DOMContentLoaded', () => {
    initApp();
    initProgressBars();
    updateProgressBars();
    
    // تحديث شريط التقدم عند تمرير الماوس
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('mouseenter', updateProgressBars);
    });
    
    // تحديث تاريخ اليوم
    const today = new Date();
    const arabicDays = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    
    const dayName = arabicDays[today.getDay()];
    const day = today.getDate();
    const month = arabicMonths[today.getMonth()];
    
    document.getElementById('currentDate').textContent = `${dayName} ${day} ${month}`;
});

// اختصارات لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    // مسافة للتحقق من الإجابة
    if (e.code === 'Space' && !e.target.matches('textarea, input')) {
        e.preventDefault();
        checkAnswer();
    }
    
    // Esc لإغلاق النوافذ المنبثقة
    if (e.code === 'Escape') {
        closeModal();
    }
    
    // الأرقام لاختيار الخيارات (1-4)
    if (e.code >= 'Digit1' && e.code <= 'Digit4') {
        const index = parseInt(e.code.slice(-1)) - 1;
        const options = document.querySelectorAll('.option');
        if (options[index]) {
            selectOption(options[index]);
        }
    }
});

// منع إغلاق الصفحة أثناء التحدي
window.addEventListener('beforeunload', (e) => {
    if (!AppState.isChallengeCompleted && AppState.timer > 0) {
        e.preventDefault();
        e.returnValue = 'لديك تحدٍ قيد التنفيذ! هل تريد المغادرة حقاً؟';
    }
});

// حفظ التقدم عند إغلاق الصفحة
window.addEventListener('unload', () => {
    saveProgress();
});