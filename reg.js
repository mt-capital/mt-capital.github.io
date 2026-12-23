/* زرار «فعّل حسابك» الثابت في كل صفحات الموقع (الصفحة الرئيسية ليها زرارها) */
(function(){
if(document.getElementById('fabReg'))return;
var inn=false;try{inn=!!localStorage.getItem('sb-tblzzsmzrdhrecmitbap-auth-token')}catch(e){}
var a=document.createElement('a');a.id='fabReg';a.href='/?reg=1';a.textContent=inn?'👤 حسابي':'👤 فعّل حسابك';
a.style.cssText='position:fixed;left:12px;bottom:14px;z-index:40;font:800 14px Cairo,Tahoma,Arial,sans-serif;border:2px solid #fff;border-radius:24px;padding:9px 15px;background:#ef5e4e;color:#fff;text-decoration:none;white-space:nowrap;box-shadow:0 8px 20px #0003';
document.body.appendChild(a);
document.body.style.paddingBottom='64px';
})();
