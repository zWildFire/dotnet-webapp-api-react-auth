import styles from "./ContactBody.module.scss";
import { useState } from 'react'

function Contact() {

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent from reload
  
    const response = await fetch("http://localhost:5193/api/message", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", 
      },
      body: JSON.stringify({
        Name: formData.name,
        Email: formData.email,
        Message: formData.message,
        Timestamp: new Date().toISOString(),
      }),
    });

    if (response.ok) {
      alert("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" }); // Reset form
    } else {
      const error = await response.json();
      alert(`Failed to send message: ${error.Error || "Unknown error"}`);
    }
  };


  return (
    <div className={styles["contact-container"]}>
      <h1>Contact Us</h1>
      <p>
        Have questions? Reach out to us, and we&apos;ll get back to you as soon
        as possible.
      </p>

      <div className={styles["contact-content"]}>
        {/* Contact Form */}
        <div className={styles["contact-form"]}>
          <h2>Send Us a Message</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
              required
            />
            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* Contact Details */}
        <div className={styles["contact-info"]}>
          <h2>Contact Information</h2>
          <p>
            <strong>📍 Address:</strong> 123 ForteRez Street, Bucharest, Romania
          </p>
          <p>
            <strong>📞 Phone:</strong> +40 123 456 789
          </p>
          <p>
            <strong>📧 Email:</strong> contact@forterez.online
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;