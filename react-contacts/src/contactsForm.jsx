import { Component } from "react";

class ContactsForm extends Component {
  state = {
    name: "",
    phone: "",
    location: ""
  };

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const newContact = {
      name: this.state.name,
      phone: this.state.phone,
      location: this.state.location
    };

    console.log(newContact);

    this.props.handleAddContact(newContact);

    this.setState({
      name: "",
      phone: "",
      location: ""
    });
  };

  render() {
    return (
      <div>
        <h2>Add New Contact</h2>

        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={this.state.name}
            onChange={this.handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={this.state.phone}
            onChange={this.handleChange}
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={this.state.location}
            onChange={this.handleChange}
            required
          />

          <button type="submit">Add Contact</button>
        </form>
      </div>
    );
  }
}

export default ContactsForm;