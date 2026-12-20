(function($){
  var page=location.pathname.split('/').pop()||'index.html';
  var cfgOK=/^https?:\/\//.test(window.SUPABASE_URL||'')&&window.supabase&&!/YOUR_/.test(window.SUPABASE_KEY||'YOUR_');
  window.sb=cfgOK?window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY):null;
  var L=[['index.html','Home'],['about.html','About'],['courses.html','Courses'],['registration.html','Register'],['registered-students.html','Students'],['contact.html','Contact'],['admin-login.html','Admin']];
  window.esc=function(s){return $('<div>').text(s==null?'':s).html();};
  window.setLoading=function($b,on){$b.toggleClass('loading',on).prop('disabled',on);};
  window.initReveal=function(){var els=document.querySelectorAll('.reveal:not(.show)');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('show')});return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}})},{threshold:.12});
    els.forEach(function(e){io.observe(e)});};
  $(function(){
    $('#site-header').replaceWith('<header class="nav"><div class="wrap nav-in"><a class="brand" href="index.html"><span class="logo">RIT</span><span>Rajeev Institute of Technology<small>Course Registration Portal &middot; Hassan</small></span></a><button class="burger" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="menu">'+L.map(function(l){return '<a href="'+l[0]+'" class="'+(l[0]===page?'active ':'')+(l[0]==='admin-login.html'?'admin':'')+'">'+l[1]+'</a>'}).join('')+'</nav></div></header>');
    $('#site-footer').replaceWith('<footer class="foot"><div class="wrap foot-g"><div><h4>Rajeev Institute of Technology, Hassan</h4><p>Quality technical education and skill-building courses for engineering students.</p></div><div><h4>Quick Links</h4>'+L.slice(0,6).map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join('')+'</div><div><h4>Contact</h4><p>Industrial Area, B.M. Road,<br>Hassan - 573201, Karnataka<br>info@rit-hassan.example</p></div></div><div class="wrap copy">&copy; '+new Date().getFullYear()+' Rajeev Institute of Technology, Hassan. All rights reserved.</div></footer>');
    $('.burger').on('click',function(){var o=$(this).toggleClass('open').hasClass('open');$('.menu').toggleClass('open',o);$(this).attr('aria-expanded',o);});
    $('.menu a').on('click',function(){$('.menu').removeClass('open');$('.burger').removeClass('open');});
    // contact form -> Supabase
    $('#contactForm').on('submit',function(e){e.preventDefault();var f=this,$m=$('#contactMsg'),v=function(n){return $.trim(f[n].value)};
      var em=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if(!v('name')||!em.test(v('email'))||v('message').length<5){return $m.attr('class','msg err').text('Please enter your name, a valid email and a message.').show();}
      if(!sb){return $m.attr('class','msg err').text('Supabase is not configured. Edit config.js.').show();}
      var $b=$(f).find('button[type=submit]');setLoading($b,true);
      sb.from('contact_messages').insert({name:v('name'),email:v('email').toLowerCase(),message:v('message')}).then(function(r){setLoading($b,false);
        if(r.error){$m.attr('class','msg err').text('Could not send your message. Please try again.').show();}else{f.reset();$m.attr('class','msg ok').text('Thank you! Your message has been sent.').show();}});});
    initReveal();
  });
})(jQuery);
