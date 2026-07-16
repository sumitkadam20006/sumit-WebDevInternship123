import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import "./UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {

        const Names = [
    {
      name: "Sumit Kadam",
      email: "sumit@gmail.com",
      phone: "9876543210",
      website: "sumit.dev",
      company: { name: "Google" },
    },
    {
      name: "Tejas Modak",
      email: "tejas@gmail.com",
      phone: "9876543211",
      website: "tejas.dev",
      company: { name: "Microsoft" },
    },
    {
      name: "Sujal Lad",
      email: "sujal@gmail.com",
      phone: "9876543212",
      website: "sujal.dev",
      company: { name: "Amazon" },
    },
    {
      name: "Tejas Varpe",
      email: "varpe@gmail.com",
      phone: "9876543213",
      website: "tejasvarpe.dev",
      company: { name: "Infosys" },
    },
    {
      name: "Aryan Kanade",
      email: "aryan@gmail.com",
      phone: "9876543214",
      website: "aryan.dev",
      company: { name: "TCS" },
    },
    {
      name: "Atharva Pote",
      email: "atharva@gmail.com",
      phone: "9876543215",
      website: "atharva.dev",
      company: { name: "Wipro" },
    },
    {
      name: "Soham Gaikwad",
      email: "soham@gmail.com",
      phone: "9876543216",
      website: "soham.dev",
      company: { name: "Accenture" },
    },
  ];
const updatedUsers = data.slice(0, 7).map((user, index) => ({
  ...user,
  ...Names[index],
}));
        setUsers(updatedUsers);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load users.");
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;

  return (
    <div className="grid">
      {users.slice(0,7).map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserList;