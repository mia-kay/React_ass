function Contacts({ contacts }) {
  return (
    <div>
      <h2>My Contacts</h2>

      {contacts.map((contact, index) => (
        <div key={index}>
          <h3>{contact.name}</h3>
          <p>Phone: {contact.phone}</p>
          <p>Location: {contact.location}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Contacts;