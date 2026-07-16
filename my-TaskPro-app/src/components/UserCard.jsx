import { useState } from "react";
import "./UserCard.css";

function UserCard({ user }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="card">
      <div className="avatar">
        {user.name?.charAt(0)}
      </div>

      <h3>{user.name}</h3>

      <p>{user.email}</p>

      <button
        onClick={() => setShowMore(!showMore)}
      >
        {showMore ? "Less" : "More"}
      </button>

      {showMore && (
        <div>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
          <p>Company: {user.company.name}</p>
        </div>
      )}
    </div>
  );
}

export default UserCard;