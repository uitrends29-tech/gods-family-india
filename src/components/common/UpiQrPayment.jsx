
import { Smartphone } from "lucide-react";
import "../../styles/components/UpiQrPayment.css";

function UpiQrCard({ title, image, upiId, mobileNumber, id }) {
  return (
    <article className="upi-qr-card" id={id}>
      <div className="upi-qr-heading">
        <Smartphone size={22} />
        <h3>{title}</h3>
      </div>

      {image ? (
        <img
          src={image}
          alt={`${title} UPI QR Code`}
          className="upi-qr-image"
        />
      ) : (
        <div className="upi-qr-placeholder">
          <Smartphone size={36} />
          <p>QR Code Image</p>
          <span>Image will be added soon</span>
        </div>
      )}

      {upiId && (
        <p className="upi-qr-detail">
          <strong>UPI ID:</strong> {upiId}
        </p>
      )}

      {mobileNumber && (
        <p className="upi-qr-detail">
          <strong>Mobile No.:</strong> {mobileNumber}
        </p>
      )}

      {/* <p className="upi-qr-instruction">
        Scan to pay with any UPI app
      </p> */}
    </article>
  );
}

export default function UpiQrPayment({ accounts = [] }) {
  if (!accounts.length) return null;

  return (
    <div className="upi-qr-grid">
      {accounts.map((account) => (
        <UpiQrCard key={account.id} {...account} />
      ))}
    </div>
  );
}
