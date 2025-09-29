// Variables globales
let currentSlide = 1;
const totalSlides = 31;

// Función para cambiar slides con animaciones mejoradas
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.slide-indicator');
    
    // Ocultar slide actual
    slides[currentSlide - 1].classList.remove('active');
    if (indicators[currentSlide - 1]) {
        indicators[currentSlide - 1].classList.remove('active');
    }
    
    // Calcular nuevo slide
    currentSlide += direction;
    
    // Verificar límites
    if (currentSlide > totalSlides) {
        currentSlide = 1;
    } else if (currentSlide < 1) {
        currentSlide = totalSlides;
    }
    
    // Mostrar nuevo slide
    slides[currentSlide - 1].classList.add('active');
    if (indicators[currentSlide - 1]) {
        indicators[currentSlide - 1].classList.add('active');
    }
    
    // Actualizar contador
    updateSlideCounter();
    
    // Actualizar barra de progreso
    updateProgressBar();
    
    // Actualizar botones
    updateNavigationButtons();
    
    console.log(`Cambiando a slide ${currentSlide} de ${totalSlides}`);
}

// Función para mostrar el slide actual
function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const slideCounter = document.getElementById('slideCounter');
    const progressFill = document.querySelector('.progress-fill');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Validar límites
    if (n > totalSlides) currentSlide = totalSlides;
    if (n < 1) currentSlide = 1;
    else currentSlide = n;
    
    // Ocultar todos los slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Mostrar slide actual
    if (slides[currentSlide - 1]) {
        slides[currentSlide - 1].classList.add('active');
    }
    
    // Actualizar contador
    if (slideCounter) {
        slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
    }
    
    // Actualizar barra de progreso
    if (progressFill) {
        const progress = (currentSlide / totalSlides) * 100;
        progressFill.style.width = progress + '%';
    }
    
    // Actualizar botones
    if (prevBtn) {
        prevBtn.disabled = currentSlide === 1;
    }
    if (nextBtn) {
        nextBtn.disabled = currentSlide === totalSlides;
    }
    
    console.log(`Mostrando slide ${currentSlide} de ${totalSlides}`);
}

// Funciones de navegación
function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(slideNumber) {
    if (slideNumber === currentSlide) return; // No hacer nada si ya estamos en ese slide
    
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.slide-indicator');
    
    // Ocultar slide actual
    slides[currentSlide - 1].classList.remove('active');
    if (indicators[currentSlide - 1]) {
        indicators[currentSlide - 1].classList.remove('active');
    }
    
    // Cambiar al slide especificado
    currentSlide = slideNumber;
    
    // Mostrar nuevo slide
    slides[currentSlide - 1].classList.add('active');
    if (indicators[currentSlide - 1]) {
        indicators[currentSlide - 1].classList.add('active');
    }
    
    // Actualizar contador
    updateSlideCounter();
    
    // Actualizar barra de progreso
    updateProgressBar();
    
    // Actualizar botones
    updateNavigationButtons();
    
    console.log(`Navegando a slide ${currentSlide} de ${totalSlides}`);
}

// Navegación con teclado
function handleKeyboard(event) {
    switch(event.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
            event.preventDefault();
            nextSlide();
            break;
        case 'ArrowLeft':
        case 'ArrowUp':
            event.preventDefault();
            previousSlide();
            break;
        case 'Home':
            event.preventDefault();
            goToSlide(1);
            break;
        case 'End':
            event.preventDefault();
            goToSlide(totalSlides);
            break;
        case 'f':
        case 'F':
            toggleFullscreen();
            break;
        case 'Escape':
            if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                } else if (document.webkitExitFullscreen) {
                    document.webkitExitFullscreen();
                } else if (document.mozCancelFullScreen) {
                    document.mozCancelFullScreen();
                } else if (document.msExitFullscreen) {
                    document.msExitFullscreen();
                }
            }
            break;
    }
}

// Pantalla completa
function toggleFullscreen() {
    if (!document.fullscreenElement && !document.webkitFullscreenElement && !document.mozFullScreenElement) {
        // Entrar en pantalla completa
        const element = document.documentElement;
        if (element.requestFullscreen) {
            element.requestFullscreen().catch(err => {
                console.log('Error al entrar en pantalla completa:', err);
            });
        } else if (element.webkitRequestFullscreen) {
            element.webkitRequestFullscreen();
        } else if (element.mozRequestFullScreen) {
            element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
            element.msRequestFullscreen();
        }
        console.log('Entrando en modo pantalla completa');
    } else {
        // Salir de pantalla completa
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
        console.log('Saliendo del modo pantalla completa');
    }
}

// Navegación táctil
let touchStartX = 0;
let touchEndX = 0;

function handleTouchStart(event) {
    touchStartX = event.changedTouches[0].screenX;
}

function handleTouchEnd(event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe izquierda - siguiente slide
            nextSlide();
        } else {
            // Swipe derecha - slide anterior
            previousSlide();
        }
    }
}

// Función para crear efecto de partículas
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    document.body.appendChild(particlesContainer);
    
    // Agregar keyframes para la animación de partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.6; }
            50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Función para agregar efectos de hover mejorados
function addHoverEffects() {
    const cards = document.querySelectorAll('.motivation-item, .model-card, .flynn-card, .app-category, .question-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 30px 80px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Función para animar elementos cuando aparecen
function animateSlideContent() {
    const activeSlide = document.querySelector('.slide.active');
    if (activeSlide) {
        const elements = activeSlide.querySelectorAll('.slide-content > *');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(40px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
}

// Función para actualizar el contador de slides
function updateSlideCounter() {
    const slideCounter = document.getElementById('slideCounter');
    if (slideCounter) {
        slideCounter.textContent = `${currentSlide} / ${totalSlides}`;
    }
}

// Función para actualizar la barra de progreso
function updateProgressBar() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        const progress = (currentSlide / totalSlides) * 100;
        progressFill.style.width = progress + '%';
    }
}

// Función para actualizar los botones de navegación
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.disabled = currentSlide === 1;
    }
    if (nextBtn) {
        nextBtn.disabled = currentSlide === totalSlides;
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Inicializando presentación...');
    
    // Mostrar primer slide
    showSlide(1);
    createParticles();
    addHoverEffects();
    
    // Animar contenido inicial
    setTimeout(() => {
        animateSlideContent();
    }, 300);
    
    // Configurar botones de navegación
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', previousSlide);
        console.log('Botón anterior configurado');
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
        console.log('Botón siguiente configurado');
    }
    
    // Configurar navegación por teclado
    document.addEventListener('keydown', handleKeyboard);
    console.log('Navegación por teclado configurada');
    
    // Configurar navegación táctil
    document.addEventListener('touchstart', handleTouchStart, false);
    document.addEventListener('touchend', handleTouchEnd, false);
    console.log('Navegación táctil configurada');
    
    // Agregar números de slide para depuración
    const slides = document.querySelectorAll('.slide');
    console.log(`Total de slides encontrados: ${slides.length}`);
    
    slides.forEach((slide, index) => {
        slide.setAttribute('data-slide', index + 1);
    });
    
    console.log('Presentación inicializada correctamente');
    console.log('Controles disponibles:');
    console.log('- Flechas del teclado: ← → ↑ ↓');
    console.log('- Barra espaciadora: siguiente slide');
    console.log('- Home/End: primer/último slide');
    console.log('- F: pantalla completa');
    console.log('- Escape: salir de pantalla completa');
    console.log('- Botones en pantalla');
    console.log('- Gestos táctiles: deslizar izquierda/derecha');
});

// Exponer funciones globalmente para depuración
window.presentationControl = {
    next: nextSlide,
    prev: previousSlide,
    goto: goToSlide,
    current: () => currentSlide,
    total: () => totalSlides
};