import { Component } from "react";
import Contacts from "./contacts";
import ContactsForm from "./contactsForm";
import "./App.css";

class App extends Component {
  state = {
    contacts: [
      {
        name: "John Doe",
        phone: "0241234567",
        location: "Accra"
      },
      {
        name: "Jane Smith",
        phone: "0551234567",
        location: "Kumasi"
      },
      {
        name: "Michael Brown",
        phone: "0201234567",
        location: "Cape Coast"
      }
    ]
  };

  handleAddContact = (newContact) => {
    this.setState({
      contacts: [...this.state.contacts, newContact]
    });
  };

  render() {
    return (
      <div className="App">
        <h1>React Contacts App</h1>

        <Contacts contacts={this.state.contacts} />

        <ContactsForm
          handleAddContact={this.handleAddContact}
        />
      </div>
    );
  }
}

export default App;