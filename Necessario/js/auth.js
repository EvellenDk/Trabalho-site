(function(){
  var KEY='bat-auth';
  var LOGIN='../login/login.html';
  if(!localStorage.getItem(KEY)){
    window.location.replace(LOGIN);
  }
  window.logout=function(){
    localStorage.removeItem(KEY);
    window.location.replace(LOGIN);
  };
})();
