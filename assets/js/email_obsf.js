$(document).ready(function () {
  $("#email_obsf, #tel_obsf").on("mouseenter.contactReveal focus.contactReveal click.contactReveal", function () {
    var link = $(this);
    var encoded = link.attr("data-contact").replace(/\+/g, " ");
    var contact = Array.from(decodeURIComponent(encoded)).reverse().join("");
    var href = "mailto:" + encodeURIComponent(contact).replace("%40", "@");

    if (this.id === "tel_obsf") {
      var prefix = contact.charAt(0) === "+" ? "+" : "";
      href = "tel:" + prefix + contact.replace(/\D/g, "");
    }

    link.attr("href", href).text(contact);
    link.removeAttr("data-contact").off(".contactReveal");
  });
});
