var currSocial;

function handleClick() {

  // remove the buttons
  document.getElementById("social-buttons").classList.add("d-none");

  // slide out the sidebar over the main subpage
  document.getElementById("sidebar").classList.add("expanded");

  // add an x
  document.getElementById("social-close").classList.remove("d-none");

  // make the name-container visible
  var cont = document.getElementById(currSocial + "-container");
  cont.classList.contains("d-none") ? cont.classList.remove("d-none") : cont.classList.add("d-none");

  document.getElementById("social-embed-header").classList.remove("d-none");
  document.getElementById("soc-i").classList.add("fa-" + currSocial);

  var txt = "";

  if (currSocial == "twitter" || currSocial == "instagram") {
    txt = "@mfa_kz";
  } else if (currSocial == "facebook") {
    txt = "KazakhstanMFA";
  } else if (currSocial == "telegram") {
    txt = "MFA Qazaqstan";
  }

  document.getElementById("soc-t").innerHTML = txt;

}

function handleClose() {

  document.getElementById("sidebar").classList.remove("expanded");
  document.getElementById("social-close").classList.add("d-none");
  var cont = document.getElementById(currSocial + "-container");
  cont.classList.add("d-none");
  document.getElementById("social-embed-header").classList.add("d-none");
  document.getElementById("soc-i").classList.remove("fa-" + currSocial);
  document.getElementById("soc-t").innerHTML = "";
  document.getElementById("social-buttons").classList.remove("d-none");

}

// I'm mixing jQuery and vanilla JS. I can't tell if I love it or hate it.

$(document).ready(function() {
  $('.btn').click(function() {
    currSocial = this.name;
    handleClick();
  });

  $('#social-close').click(function() {
    handleClose();
  });

  $('#topbar').click(function() {
    handleClose();
  });

  $('#content').click(function() {
    handleClose();
  });

});
