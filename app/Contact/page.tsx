export default function ContactPage() {
  const contacts = [
    {
      name: "Email",
      url: "mailto:Bsnmraincarnated@gmail.com",
      icon: "fas fa-envelope",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/naufal.zaidan.583",
      icon: "fab fa-facebook",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/arusuginz",
      icon: "fab fa-instagram",
    },
    {
      name: "GitHub",
      url: "https://github.com/ArusugiNz",
      icon: "fab fa-github",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/6281330099087",
      icon: "fab fa-whatsapp",
    },
  ];

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Me</h1>
      <ul className="contact-list">
        {contacts.map((c) => (
          <li key={c.name} className="contact-item">
            <i className={`${c.icon} contact-icon`} />
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              {c.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
