$(function () {

  $('.cliffs-grid').on('click', 'img', function () {
  
    var fullSrc = $(this).attr('data-full') || $(this).attr('src');
    var alt = $(this).attr('alt') || '';

  
    $('.box').find('img').remove();
    $('<img>', { src: fullSrc, alt: alt }).appendTo('.box');

    
    $('body').addClass('lb-open');
    $('.backdrop').css('display', 'block').animate({ opacity: 0.5 }, 200);
    $('.box').fadeIn(200);
  });

  function closeLB () {
    $('.box').fadeOut(150);
    $('.backdrop').animate({ opacity: 0 }, 150, function () {
      $(this).css('display', 'none');
    });
    $('body').removeClass('lb-open');
  }

  $('.backdrop, .box .close').on('click', closeLB);

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') closeLB();
  });
});
