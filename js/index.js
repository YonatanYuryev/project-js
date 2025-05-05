(function () {
  const contacts = [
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
  ];
  const contactsListElement = document.body.querySelector('.contacts-list');
  const foundUserCountElement = document.body.querySelector('.main-found-user');

  showContacts(contacts, contactsListElement);
  showContactsCount();
  onAddContact();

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

  function getContactsCount() {
    const contacts = document.body.querySelectorAll('.contacts-item');
    
    return contacts.length;
  }

  function showContactsCount() {
    const ContactsCount = getContactsCount();
    const text = document.createTextNode(`${ContactsCount} people`)
    foundUserCountElement.appendChild(text);
  }

  function showCreateContactModal() {
    const modalWrapperElement = document.body.querySelector('.modal-bg');
    const modalFormElement = document.body.querySelector('.modal-form');
    modalWrapperElement.style.display = 'flex';
    modalFormElement.style.display = 'flex';

    const modalCloseIcon = document.body.querySelector('.modal-close-icon');

    modalCloseIcon.addEventListener('click', () => {
      modalWrapperElement.style.display = 'none';
      modalFormElement.style.display = 'none';
    });
    modalWrapperElement.addEventListener('click', (event) => {
    if (event.target !== modalFormElement) {
        modalWrapperElement.style.display = 'none';
        modalFormElement.style.display = 'none';
      }
      console.log(event.target);
    });
  }

  function onAddContact() {
    const addButton = document.body.querySelector('.add-contact-button');
    addButton.addEventListener('click', () => {
      showCreateContactModal();
      const createdContact =  `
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
      contactsListElement.insertAdjacentHTML('beforeend', createdContact);
    })
  };
})()