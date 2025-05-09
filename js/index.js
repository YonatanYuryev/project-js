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
  const contactsItemsElement = document.body.querySelectorAll('.contacts-item');
  const foundContactCountElement = document.body.querySelector('.main-found-contact');
  const modalWrapperElement = document.body.querySelector('.modal-bg');
  const modalFormElement = document.body.querySelector('.modal-form');
  const modalWindowElement = document.body.querySelector('.modal-window');
  const modalCloseIcon = document.body.querySelector('.modal-close-icon');
  const modalSaveButton = document.body.querySelector('.modal-save-button');
  const addContactButton = document.body.querySelector('.add-contact-button');

  init();

  function init() {
    showContacts(model.contacts, contactsListElement);
    showContactsCount();
    onAddContact();
  }

  function showContacts(contacts, listHtml) {
      contacts.map((contact) => {
        const contactHtml = `
                  <li class="contacts-item">
                  <div class="contacts-item-info">
                    <img class="contacts-item-avatar" src="${contact.avatarUrl}" alt="contact-${contact.id}" />
                    <span class="contacts-item-name">${contact.name}</span>
                  </div>
                  <div class="contacts-item-controls">
                    <i class="fa-solid fa-circle-info info-icon"></i>
                    <i class="fa-regular fa-pen-to-square edit-icon"></i>
                    <i class="fa-regular fa-trash-can remove-contact-icon"></i>
                  </div>
                </li>
        `;
    
        listHtml.insertAdjacentHTML('beforeend', contactHtml);
        });
  }

  function updateContacts(contacts, listHtml) {
    listHtml.replaceChildren();
    contacts.map((contact) => {
      const contactHtml = `
                <li class="contacts-item">
                <div class="contacts-item-info">
                  <img class="contacts-item-avatar" src="${contact.avatarUrl}" alt="contact-${contact.id}" />
                  <span class="contacts-item-name">${contact.name}</span>
                </div>
                <div class="contacts-item-controls">
                  <i class="fa-solid fa-circle-info info-icon"></i>
                  <i class="fa-regular fa-pen-to-square edit-icon"></i>
                  <i class="fa-regular fa-trash-can remove-contact-icon"></i>
                </div>
              </li>
      `;
      listHtml.insertAdjacentHTML('beforeend', contactHtml);
      });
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

  function createContact() {
    modalSaveButton.removeEventListener('click', handleCreateContact);
    modalSaveButton.addEventListener('click', handleCreateContact);
  }

  function handleCreateContact() {
    console.log("DB Before",model.contacts);
    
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
    })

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
    console.log("DB After",model.contacts);
    
    updateContacts(model.contacts, contactsListElement);
    clearInputs();
    closeModalCss();
  }

  function onCloseModal() {
    function onClickOutsideModal(event) {
      if (!modalWindowElement.contains(event.target)) {
        closeModalCss();
      }
    }
    function onClickCloseModal() {
      modalCloseIcon.addEventListener('click', () => {
        closeModalCss();
      });
    }

    modalWrapperElement.addEventListener('click', onClickOutsideModal);
    onClickCloseModal();
  }

  function closeModalCss() {
    modalWrapperElement.style.display = 'none';
    modalFormElement.style.display = 'none';
  }

  function clearInputs() {
    const modalInputs = document.body.querySelectorAll('.modal-input');
    modalInputs.forEach((input) => {
      input.value = '';
    })
  }

  function onAddContact() {
    addContactButton.addEventListener('click', () => {
      showCreateContactModal();
      createContact();
      onCloseModal();
    })
  };
  
})()

