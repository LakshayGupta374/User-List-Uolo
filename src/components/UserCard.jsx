function UserCard({ user, onDelete }) {
    return (
        <div className="user-card">
            <img
            src={user.image}
            alt={user.firstName}
            className="user-avatar"
            />
<div className="user-info">
    <h3>{user.firstName}</h3>
    <p>{user.email}</p>
</div>

<button className="delete-btn" onClick={() =>   onDelete(user.id)}>
    Delete
</button> 
</div>
    );
}
export default UserCard;
