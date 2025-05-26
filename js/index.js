(function () {
  const model = {
    contacts: [
      {
        id: 1,
        name: 'John Dow',
        info: {
          name: 'John Dow',
          phone: '0512345',
          address: 'Texas',
          age: '32',
          imageUrl: '../images/contact2.jpg'
        },
        avatarUrl: '../images/contact2.jpg',
      },
      {
        id: 2,
        name: 'Bertie Yates',
        info: {
          name: 'Bertie Yates',
          phone: '1234567',
          address: 'New York',
          age: '28',
          imageUrl: '../images/contact1.webp'
        },
        avatarUrl: '../images/contact1.webp',
      },
      {
        id: 3,
        name: 'Anna Cura',
        info: {
          name: 'Anna Cura',
          phone: '02345671',
          address: 'Florida',
          age: '22',
          imageUrl: '../images/contact3.webp'
        },
        avatarUrl: '../images/contact3.webp',
      },
      {
        id: 4,
        name: 'Solomon Fid',
        info: {
          name: 'Solomon Fid',
          phone: '1234567',
          address: 'Mexico',
          age: '35',
          imageUrl: '../images/contact4.jpg'
        },
        avatarUrl: '../images/contact4.jpg',
      },
      {
        id: 5,
        name: 'Daniel Rune',
        info: {
          name: 'Daniel Rune',
          phone: '0234678934',
          address: 'New Jersey',
          age: '41',
          imageUrl: '../images/contact5.jpg'
        },
        avatarUrl: '../images/contact5.jpg',
      },
    ]
  };
  const contactsListElement = document.body.querySelector('.contacts-list');
  const foundContactCountElement = document.body.querySelector('.main-found-contact');
  const modalWrapperElement = document.body.querySelector('.modal-bg');
  const modalInfoElement = document.body.querySelector('.modal-info');
  const modalFormElement = document.body.querySelector('.modal-form');
  const modalWindowElement = document.body.querySelector('.modal-window');
  const modalCloseIcon = document.body.querySelector('.modal-close-icon');
  const modalSaveButton = document.body.querySelector('.modal-save-button');
  const addContactButton = document.body.querySelector('.add-contact-button');
  const removeAllContactsButton = document.body.querySelector('.remove-all-button');
  const infoButtons = document.body.querySelectorAll('.info-icon');
  const searchInputElement = document.body.querySelector('.main-contacts-input-field');

  init();

  function init() {
    showContacts();
    showContactsCount();
    onClickAddContact();
    onClickRemoveAllContacts();
    onClickRemoveById();
    onClickGetContactInfo();
    onInputContactName();
  }

  function onInputContactName() {
    console.log('Input');
    const foundContacts = [];
    searchInputElement.addEventListener('input', (e) => {
      const value = e.target.value;
      foundContacts = model.contacts.filter((contact) => contact.name.includes(value)); 
      console.log(foundContacts);
    });
    updateContacts();
  }

  function createContactHTML(contact) {
    const contactHtml = `
        <li class="contacts-item" data-id="${contact.id}">
          <div class="contacts-item-info">
            <img class="contacts-item-avatar" src="${contact.avatarUrl}" alt="contact-${contact.id}" />
            <span class="contacts-item-name">${contact.name}</span>
          </div>
          <div class="contacts-item-controls">
            <i class="fa-solid fa-circle-info info-icon"></i>
            <i class="fa-regular fa-pen-to-square edit-icon"></i>
            <i class="fa-regular fa-trash-can remove-contact-icon"></i>
          </div>
        </li>`;
        return contactHtml;
  }

  function sortContacts() {
    model.contacts.sort((a, b) => a.name.localeCompare(b.name));
  }

  function showContacts() {
    sortContacts();
    model.contacts.map((contact) => {
      const contactHtml = createContactHTML(contact);
  
      contactsListElement.insertAdjacentHTML('beforeend', contactHtml);
      });
  }

  function updateContacts() {
    sortContacts();
    contactsListElement.replaceChildren();
    if (model.contacts.length == 0) {
      const li = document.createElement('li');
      li.textContent = 'The list is empty';
      contactsListElement.appendChild(li);
    } else {
      model.contacts.map((contact) => {
        const contactHtml = createContactHTML(contact);
        contactsListElement.insertAdjacentHTML('beforeend', contactHtml);
        });
    }
      showContactsCount();
  }

  function getContactsCount() {
    const contacts = document.body.querySelectorAll('.contacts-item');
    
    return contacts.length;
  }

  function showContactsCount() {
    const contactsCount = getContactsCount();
    const text = document.createTextNode(`${contactsCount} people`)
    foundContactCountElement.textContent = '';
    foundContactCountElement.appendChild(text);
  }

  function showCreateContactModal() {
    modalWrapperElement.style.display = 'flex';
    modalFormElement.style.display = 'flex';
  }

  function onClickCreateContact() {
    modalSaveButton.removeEventListener('click', handleCreateContact);
    modalSaveButton.addEventListener('click', handleCreateContact);
  }

  function handleCreateContact() {
    const modalInputs = document.body.querySelectorAll('.modal-input');
    const newId = model.contacts.length;
    const inputValues = {};

    if(model.contacts[newId]) {
      alert("This contact already exist!");
      return;
    }

    modalInputs.forEach((input) => {
      if (input.value == '') {
        alert("One of the inputs is empty!");
        return;
      }
      const key = input.getAttribute('data-type');
      inputValues[key] = input.value;
    });

    const newContact = {
      id: newId+1,
      name: inputValues.name,
      info: {
        name: inputValues.name,
        phone: inputValues.phone,
        address: inputValues.address,
        age: inputValues.age,
        imageUrl: inputValues.imageUrl
      },
      avatarUrl: inputValues.imageUrl,
    }

    model.contacts.push(newContact);
    
    updateContacts();
    clearInputs(modalInputs);
    hideModal();
  }

  function onClickCloseModal() {
    function onClickOutsideModal(event) {
      if (!modalWindowElement.contains(event.target)) {
        hideModal();
      }
    }
    function onClickCloseButtonModal() {
      modalCloseIcon.addEventListener('click', () => {
        hideModal();
      });
    }

    modalWrapperElement.addEventListener('click', onClickOutsideModal);
    onClickCloseButtonModal();
  }

  function hideModal() {
    modalWrapperElement.style.display = 'none';
    modalFormElement.style.display = 'none';
    modalInfoElement.style.display = 'none';
  }

  function clearInputs(inputs) {
    inputs.forEach((input) => {
      input.value = '';
    })
  }

  function onClickAddContact() {
    addContactButton.addEventListener('click', () => {
      showCreateContactModal();
      onClickCreateContact();
      onClickCloseModal();
    })
  };

  function onClickRemoveAllContacts() {
    removeAllContactsButton.addEventListener('click', () => {
      model.contacts.length = 0;
      updateContacts();
    })
  };

  function onClickRemoveById() {
    contactsListElement.addEventListener('click', (event) => {
      if (event.target.classList.contains('remove-contact-icon')) {
        const contact = event.target.closest('li');
        if(!contact) return;
        const id = +contact.getAttribute('data-id');
        
        model.contacts = model.contacts
          .filter((item) => item.id !== id)
          .map((item) => {
            if (item.id < id) {
              return item;
            }
            return {...item , id: item.id - 1};
          });
        
        updateContacts();
      }
    })
  };

  function onClickGetContactInfo() {

    contactsListElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('info-icon')) {
        const currentId = +e.target.closest('.contacts-item').getAttribute('data-id');
        const foundContact = model.contacts.find(contact => contact.id == currentId);
        fillContactInfo(foundContact.info)
      }
    });
  }

  function fillContactInfo(info) {
    Object.entries(info).forEach(([key, value]) => {
      if (key == 'imageUrl') return;
      const element = document.body.querySelector(`[data-${key}]`);
      
      if (element) {
        element.textContent = value;
      }
    });

    showContactInfoModal();
    onClickCloseModal();
  }

  function showContactInfoModal() {
    modalWrapperElement.style.display = 'flex';
    modalInfoElement.style.display = 'flex';
  }

})()

