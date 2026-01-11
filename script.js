document.getElementById('contactForm')?.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Pesan berhasil dikirim!');
});

function scrollToSection(sectionId){
    document.querySelector('.' + sectionId)?.scrollIntoView({ behavior: 'smooth' });
}