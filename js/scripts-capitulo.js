$(document).ready(function() {
    
    // Inicializar todos los tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl, {
            container: 'body',
            delay: { show: 200, hide: 100 }
        });
    });
    
    // Modo Lectura Toggle
    let modoLecturaActivo = false;
    
    $('#btnModoLectura').on('click', function() {
        modoLecturaActivo = !modoLecturaActivo;
        
        if (modoLecturaActivo) {
            $('body').addClass('modo-lectura-oscuro');
            $(this).html('<i class="bi bi-brightness-high"></i> Modo Normal');
        } else {
            $('body').removeClass('modo-lectura-oscuro');
            $(this).html('<i class="bi bi-moon-stars"></i> Modo Lectura');
        }
    });
    
    // Smooth scroll para navegación
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.getAttribute('href'));
        
        if (target.length && target.attr('id') !== 'btnModoLectura') {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    // Botón volver arriba
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#btnVolverArriba').fadeIn();
        } else {
            $('#btnVolverArriba').fadeOut();
        }
    });
    
    // Crear botón volver arriba si no existe
    if ($('#btnVolverArriba').length === 0) {
        $('body').append(`
            <button id="btnVolverArriba" class="btn btn-primary rounded-circle position-fixed" 
                    style="bottom: 30px; right: 30px; display: none; z-index: 1000;">
                <i class="bi bi-arrow-up"></i>
            </button>
        `);
        
        $('#btnVolverArriba').on('click', function() {
            $('html, body').animate({ scrollTop: 0 }, 600);
        });
    });
    
    // Efecto hover en intervenciones
    $('.intervencion').hover(
        function() {
            $(this).addClass('shadow-sm');
        },
        function() {
            $(this).removeClass('shadow-sm');
        }
    );
    
    // Resaltar intervenciones de Krishnamurti al hacer scroll
    $(window).on('scroll', function() {
        $('.intervencion').each(function() {
            var position = $(this).offset().top;
            var windowTop = $(window).scrollTop();
            var windowHeight = $(window).height();
            
            if (position < windowTop + windowHeight * 0.7 && 
                position > windowTop + windowHeight * 0.3) {
                if ($(this).find('.krishnamurti').length > 0) {
                    $(this).addClass('border-start border-4 border-danger');
                }
            } else {
                $(this).removeClass('border-start border-4 border-danger');
            }
        });
    });
});