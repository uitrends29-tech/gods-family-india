
import { MessageCircle } from "lucide-react";
import "../../styles/whatsapp.css";

const WhatsAppButtonContact = () => {
  const phoneNumber = "919677486631";

  return (
     <a
      href={`https://wa.me/${phoneNumber}`}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={27} />
    </a>
  )
}

export default WhatsAppButtonContact