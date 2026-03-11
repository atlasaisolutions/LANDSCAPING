import React, { useState, useEffect } from 'react';

const images = [
  { id: 1, src: "https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546158752_818669404069457_7689155944506865696_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_ohc=q5OWfPwfgcoQ7kNvwFWu0rR&_nc_oc=AdlVNBkM3JT4OFQBqxOo27R7b6gNPPQgWW8t--488ZYU3WXYoMr6nlFefs_utM7pdFY&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=UPTZqdXASMBoGx1XZW6vtg&_nc_ss=8&oh=00_AfxE8-2HScsCMHSgaF9qNNy5xK3XJZ-sv3hrkiGgU1PyGQ&oe=69B513C9", category: "trees" },
  { id: 2, src: "https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/545672442_818669364069461_5827992196580216505_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=106&ccb=1-7&_nc_sid=7b2446&_nc_ohc=pAaCZbV5OnoQ7kNvwE9T8jO&_nc_oc=Adn2zTP8naH8d_zIjI6eSN-oAM-RqGVDdajDkxX66T3qN_SJORuz3R3paA_n8GsbS_E&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=hu0KJD4kHPhWfouW9CyTdA&_nc_ss=8&oh=00_AfyAUe6fg2ymxD8mEEYcX1me7XT4kpdebl4yBKnQafoRCw&oe=69B52629", category: "trees" },
  { id: 3, src: "https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546173379_818669317402799_2395097078496679248_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=103&ccb=1-7&_nc_sid=7b2446&_nc_ohc=re4NqtB916MQ7kNvwGRZvxb&_nc_oc=Adm831BW_1haXKkWOJyt8-ryGx3JiyS-bazjyXyfbflryQ-yt6e06N83VYICaw_PYpg&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=wzPkSbTqlyCRrkZUr6rS-w&_nc_ss=8&oh=00_AfyDGtixXB8ln4LyEXScry77ZNkiFLLtxkV7FqSUf68jFg&oe=69B52439", category: "landscaping" },
  { id: 4, src: "https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/473019093_626068529988458_5855212250022336163_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=2a1932&_nc_ohc=Mh_9E8YpXNcQ7kNvwG86eYm&_nc_oc=Adkkz8FGTEml0T_8NPj31WswUc9XJqlOqhfrsPCpG6YiE8wHUUsYlmiQ0l_Yq7tQ3Cs&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-8LsjiTkX2TaarKI4TGeqQ&_nc_ss=8&oh=00_AfyZpugflbdJHAN8siCbX4A3NDiDpGa7y9m082DVI--TrQ&oe=69B50E90", category: "landscaping" },
  { id: 5, src: "https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546742214_818669014069496_5001948626789182371_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_ohc=NRyCWJtGVwkQ7kNvwFyM0kL&_nc_oc=AdkGNmdVibrYkPpspfsWhIBaaUquogKLX_YV7pLh8_YpzH40Py0nv_ys7wmU6m9sLaA&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=RyAiTqrzds2JptN2sBYDEA&_nc_ss=8&oh=00_AfxotAz_qQ2TnVX0PvRd_6hOUYpJnIfNoRDldq1mxSUj0g&oe=69B52A95", category: "landscaping" },
  { id: 6, src: "https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/546328129_818668987402832_1182692683927484173_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=7b2446&_nc_ohc=x1PjFzyKJJgQ7kNvwG2yY6z&_nc_oc=AdlZqXkKqIkGyqOfjSNnDRQ-hXu7ng-b9kkYbYn20vZmrphrrVGrdGX4tZoNGRzQs4w&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=8OgdAsL8-hmR0tYNL8aJkw&_nc_ss=8&oh=00_AfwUA4BmJL9Gci1UcKQf3tgVY3Q9ouiSXEP3uL5vlJYRsw&oe=69B52367", category: "trees" },
  { id: 7, src: "https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546114778_818669034069494_2378146955654289951_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=105&ccb=1-7&_nc_sid=7b2446&_nc_ohc=DlbmfkwbcvsQ7kNvwG8deAI&_nc_oc=AdlCmO3joJpQvfNEf74zvLLxIODn6GvlHfsQ1MpHtHWXI-wFh0LAX9PAUBnDLxSaKmw&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=vf29EM0u-5V6jJbI_8XIag&_nc_ss=8&oh=00_Afx_lK-MuWKmun-3YEHPBbrTkwWkPDppZzcwTWzeYvEV2g&oe=69B5245B", category: "landscaping" },
  { id: 8, src: "https://scontent-iad3-1.xx.fbcdn.net/v/t39.30808-6/545677321_818669100736154_7843680768995134348_n.jpg?stp=c0.169.1536.1536a_cp6_dst-jpg_s552x414_tt6&_nc_cat=110&ccb=1-7&_nc_sid=5df8b4&_nc_ohc=JqyiJgjouqgQ7kNvwGE4T6r&_nc_oc=Adm2d4Te4GGmlkKCKOf5QAmD5gqe_HzLffbA9yQSEuqbgoB5fnmBx892h6IYLQCMhhc&_nc_zt=23&_nc_ht=scontent-iad3-1.xx&_nc_gid=-8LsjiTkX2TaarKI4TGeqQ&_nc_ss=8&oh=00_AfxVyT-oam1HHoCbcns6R1bgoPqFJa5FleDvYeIj0-5WYA&oe=69B51C70", category: "lawn" }
];

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <>
      <section className="page-hero hero-section" style={{ minHeight: '400px', height: '50vh' }}>
        <div className="hero-bg parallax" style={{ backgroundImage: `url('https://scontent-iad3-2.xx.fbcdn.net/v/t39.30808-6/546114778_818669034069494_2378146955654289951_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=105&ccb=1-7&_nc_sid=7b2446&_nc_ohc=DlbmfkwbcvsQ7kNvwG8deAI&_nc_oc=AdlCmO3joJpQvfNEf74zvLLxIODn6GvlHfsQ1MpHtHWXI-wFh0LAX9PAUBnDLxSaKmw&_nc_zt=23&_nc_ht=scontent-iad3-2.xx&_nc_gid=vf29EM0u-5V6jJbI_8XIag&_nc_ss=8&oh=00_Afx_lK-MuWKmun-3YEHPBbrTkwWkPDppZzcwTWzeYvEV2g&oe=69B5245B')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content flex-col items-center justify-center fade-in-up is-visible">
          <h1 className="hero-title text-center" style={{marginTop: '4rem'}}>Gallery</h1>
          <p className="hero-subtitle text-center">A showcase of our master craftsmanship.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-filters flex justify-center gap-sm mb-lg flex-wrap">
            <button className={`btn btn-outline ${filter === 'all' ? 'active-filter' : ''}`} style={{borderColor: filter === 'all' ? 'var(--clr-primary)' : '#ccc', color: filter==='all' ? 'var(--clr-primary)' : '#666'}} onClick={() => setFilter('all')}>All Works</button>
            <button className={`btn btn-outline ${filter === 'trees' ? 'active-filter' : ''}`} style={{borderColor: filter === 'trees' ? 'var(--clr-primary)' : '#ccc', color: filter==='trees' ? 'var(--clr-primary)' : '#666'}} onClick={() => setFilter('trees')}>Tree Services</button>
            <button className={`btn btn-outline ${filter === 'landscaping' ? 'active-filter' : ''}`} style={{borderColor: filter === 'landscaping' ? 'var(--clr-primary)' : '#ccc', color: filter==='landscaping' ? 'var(--clr-primary)' : '#666'}} onClick={() => setFilter('landscaping')}>Landscaping</button>
            <button className={`btn btn-outline ${filter === 'lawn' ? 'active-filter' : ''}`} style={{borderColor: filter === 'lawn' ? 'var(--clr-primary)' : '#ccc', color: filter==='lawn' ? 'var(--clr-primary)' : '#666'}} onClick={() => setFilter('lawn')}>Lawn Care</button>
          </div>

          <div className="gallery-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 'var(--space-sm)',
            gridAutoRows: '300px'
          }}>
            {filteredImages.map((img, index) => (
              <div 
                key={img.id} 
                className="gallery-item cursor-pointer" 
                style={{
                  backgroundImage: `url('${img.src}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  transition: 'transform 0.3s',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onClick={() => openLightbox(index)}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              ></div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="lightbox" style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={closeLightbox}>
          <button onClick={closeLightbox} style={{ position: 'absolute', top: '20px', right: '30px', background: 'transparent', border: 'none', color: 'white', fontSize: '2rem', cursor: 'pointer' }}>&times;</button>
          <button onClick={prevImage} style={{ position: 'absolute', left: '20px', background: 'transparent', border: 'none', color: 'white', fontSize: '3rem', cursor: 'pointer' }}>&#8249;</button>
          <img src={filteredImages[currentImageIndex].src} alt="Gallery item full size" style={{ maxHeight: '90vh', maxWidth: '90vw', objectFit: 'contain' }} />
          <button onClick={nextImage} style={{ position: 'absolute', right: '20px', background: 'transparent', border: 'none', color: 'white', fontSize: '3rem', cursor: 'pointer' }}>&#8250;</button>
          <div style={{ position: 'absolute', bottom: '20px', color: 'white' }}>{currentImageIndex + 1} / {filteredImages.length}</div>
        </div>
      )}
    </>
  );
};

export default Gallery;
