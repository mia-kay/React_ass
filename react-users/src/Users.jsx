function Users({ users }) {
  return (
    <section className="users-grid" aria-label="Users list">
      {users.map((user) => (
        <article className="user-card" key={user.email}>
          <div className="user-card-header">
            <div className="user-avatar" aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="user-name">{user.name}</h2>
          </div>

          <dl className="user-details">
            <div className="user-detail-row">
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div className="user-detail-row">
              <dt>Gen</dt>
              <dd>
                <span className="gen-badge">Gen {user.gen}</span>
              </dd>
            </div>
          </dl>
        </article>
      ))}
    </section>
  )
}

export default Users
