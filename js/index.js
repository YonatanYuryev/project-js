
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
        isFavorite: false,
        category: "work",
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
        isFavorite: false,
        category: "family",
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
        isFavorite: false,
        category: "work",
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
        isFavorite: false,
        category: "family",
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
        isFavorite: false,
        category: "work",
      },
    ],
    favorites: [],
  };
  const wrapperElement = document.body.querySelector('.wrapper');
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
  const searchInputElement = document.body.querySelector('.main-contacts-input-field');
  const inputsElements = document.body.querySelectorAll('.modal-input');
  const themeControlsElement = document.body.querySelector('.theme-icons');
  const favoritesBtn = document.body.querySelector('.favorites-btn');
  const selectDropdown = document.body.querySelector('.category-select');

  init();

  function init() {
    onChangeTheme();
    showContacts();
    onMouseOverContact();
    showContactsCount();
    onClickAddContact();
    onClickRemoveAllContacts();
    onClickRemoveById();
    onClickGetContactInfo();
    onClickEditContactInfo();
    onInputContactName();
    onClickAddFavorite();
    onClickShowFavorites();
  }

  function onClickCategory() {
    selectDropdown.addEventListener('click', (e) => {
      if (e.target.classList.contains('.category-option')) {
        const value = e.target.getAttribute('value');
      }
    })
  }

  function onClickShowFavorites() {
    favoritesBtn.addEventListener('click', () => {
      const isActive = favoritesBtn.getAttribute('data-active');
      sortContacts();
      contactsListElement.replaceChildren();
      if (isActive === 'true') {
        showContacts();
        favoritesBtn.setAttribute('data-active', 'false');
        return;
      }
      model.contacts.map((contact) => {
        if (!contact.isFavorite) return;
        const contactHtml = createContactHTML(contact);
        contactsListElement.insertAdjacentHTML('beforeend', contactHtml);
      });
      favoritesBtn.setAttribute('data-active', 'true');
    });
  }

  function onClickAddFavorite() {
    contactsListElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-favorite')) {
        const addFavoriteBtn = e.target;
        const contactEl = e.target.closest('li');
        const id = +contactEl.getAttribute('data-id');
        if (addFavoriteBtn.getAttribute('data-added') === 'true') {
          const favoriteContact = model.contacts.find((contact) => contact.id === id);
          favoriteContact.isFavorite = false;
          addFavoriteBtn.setAttribute('data-added', 'false');
        } else {
          model.contacts = model.contacts.map((contact) => {
            if (contact.id !== id) {
              return contact;
            }
            return { ...contact, isFavorite: true };
          });
          addFavoriteBtn.setAttribute('data-added', 'true');
        }
      }
    })
  }

  function onChangeTheme() {
    themeControlsElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('fa-sun')) {
        wrapperElement.classList.remove('dark');
        wrapperElement.classList.add('light');
        document.body.querySelector('.fa-moon').style.display = 'block';
        document.body.querySelector('.fa-sun').style.display = 'none';
      }
      if (e.target.classList.contains('fa-moon')) {
        wrapperElement.classList.remove('light');
        wrapperElement.classList.add('dark');
        document.body.querySelector('.fa-moon').style.display = 'none';
        document.body.querySelector('.fa-sun').style.display = 'block';
      }
    });
  }

  function onClickEditContactInfo() {
    contactsListElement.addEventListener('click', (e) => {
      if (e.target.classList.contains('edit-icon')) {
        const id = +e.target.closest('li').getAttribute('data-id');
        resetInvalidInputs();
        showCreateContactModal();
        onClickSaveEditedInfo(id);
        onClickCloseModal();
      }
    })
  }

  let currentEditHandler = null;

  function onClickSaveEditedInfo(id) {
    if (currentEditHandler) {
      modalSaveButton.removeEventListener('click', currentEditHandler);
    }
    currentEditHandler = (e) => handleEditContactInfo(id);
    modalSaveButton.addEventListener('click', currentEditHandler);
  }

  function handleEditContactInfo(id) {
    const modalInputs = document.body.querySelectorAll('.modal-input');
    const inputValues = {};

    let invalidInputs = [];
    
    modalInputs.forEach((input) => {
      const type = input.getAttribute('data-type');
      const value = input.value;
      const isValid = FormValidateService.isValidInput(type, value);

      if (!isValid) {
        invalidInputs.push(input);
      } else {
        const key = input.getAttribute('data-type');
        inputValues[key] = input.value;
      }
    });

    if (invalidInputs.length == modalInputs.length) {
      showInvalidInputs(invalidInputs);
      const invalidInputsTypes = [];
      for (let i = 0; i < invalidInputs.length; i++) {
        invalidInputsTypes[i] = invalidInputs[i].getAttribute('data-type');
      }
      ErrorHandler.alertError(invalidInputsTypes.join(', '))
      return;
    }

    let contact = model.contacts.find((item) => item.id == id);

    for (const key in inputValues) {
      if (key == 'name') {
        contact[key] = inputValues[key];
        contact.info[key] = inputValues[key];
      } else if (key == 'imageUrl') {
        contact.avatarUrl = inputValues[key];
        contact.info[key] = inputValues[key];
      } else {
        contact[key] = inputValues[key];
      }
    }

    resetInvalidInputs();
    updateContacts();
    clearInputs(modalInputs);
    hideModal();
  }

  function onMouseOverContact() {
    contactsListElement.addEventListener('mouseover', (e) => {
      if (e.target.classList.contains('contacts-item')) {
        e.target.closest('li').classList.add('hovered');
      }
    })
    contactsListElement.addEventListener('mouseout', (e) => {
      if (e.target.classList.contains('contacts-item')) {
        e.target.closest('li').classList.remove('hovered');
      }
    })
  }

  function onInputContactName() {
    let foundContacts = [];
    searchInputElement.addEventListener('input', (e) => {
      const value = e.target.value;
      
      if (value == '') {
        updateContacts();
        return;
      }
      foundContacts = model.contacts.filter((contact) => {
        if (contact.name.includes(value)) {
          return contact;
        }
        return;
      });
      
      showFoundContactsByInput(foundContacts); 
    });
  }

  function showFoundContactsByInput(contacts) {
    contactsListElement.replaceChildren();

    contacts.map((contact) => {
      const contactHtml = createContactHTML(contact);
      contactsListElement.insertAdjacentHTML('beforeend', contactHtml);
    });
  }

  function createContactHTML(contact) {
    const contactHtml = `
        <li class="contacts-item" data-id="${contact.id}">
          <div class="contacts-item-info">
            <img class="contacts-item-avatar" src="${contact.avatarUrl}" alt="contact-${contact.id}" />
            <span class="contacts-item-name">${contact.name}</span>
          </div>
          <div class="contacts-item-controls">
            <i class="category" data-category="${contact.category}">${contact.category}</i>
            <i class="fa-solid fa-star add-favorite" data-added="${contact.isFavorite}"></i>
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

  function addContact(contact) {
    model.contacts.push(contact);
    sortContacts();
  }

  function removeContactById(id) {
    model.contacts = model.contacts
    .filter((item) => item.id !== id)
    .map((item) => {
      if (item.id < id) {
        return item;
      }
      return {...item , id: item.id - 1};
    });
  }

  function removeAllContacts() {
    model.contacts.length = 0;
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

  function resetInvalidInputs() {
    inputsElements.forEach((input) => {
      input.setAttribute('data-valid', 'true');
    })
  }

  function handleCreateContact() {
    const modalInputs = document.body.querySelectorAll('.modal-input');
    const newId = model.contacts.length;
    const inputValues = {};

    resetInvalidInputs();

    if(model.contacts[newId]) {
      alert("This contact is already exist!");
      return;
    }

    const invalidInputs = [];

    modalInputs.forEach((input) => {
      const type = input.getAttribute('data-type');
      const value = input.value;
      const isValid = FormValidateService.isValidInput(type, value);

      if (!isValid) {
        invalidInputs.push(input);
      } else {
        const key = input.getAttribute('data-type');
        inputValues[key] = input.value;
      }
    });
    
    if (invalidInputs.length > 0) {
      showInvalidInputs(invalidInputs);
      return;
    }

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
      isFavorite: false,
      category: inputValues.category
    }

    resetInvalidInputs();
    addContact(newContact);
    updateContacts();
    clearInputs(modalInputs);
    hideModal();
  }

  function showInvalidInputs(inputs) {
    inputs.forEach((input) => {
      input.setAttribute('data-valid', 'false');
    })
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
    const inputs = document.body.querySelectorAll('input')
    clearInputs(inputs);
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
      resetInvalidInputs();
      showCreateContactModal();
      onClickCreateContact();
      onClickCloseModal();
    })
  };

  function onClickRemoveAllContacts() {
    removeAllContactsButton.addEventListener('click', () => {
      removeAllContacts();
      updateContacts();
    })
  };

  function onClickRemoveById() {
    contactsListElement.addEventListener('click', (event) => {
      if (event.target.classList.contains('remove-contact-icon')) {
        const contact = event.target.closest('li');
        if(!contact) return;
        const id = +contact.getAttribute('data-id');
        removeContactById(id);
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



  class FormValidateService {
    static isValidName(name) {
      return /^[A-Za-zА-Яа-яЁё\s'-]{2,30}$/.test(name);
    }
  
    static isValidPhone(phone) {
      return /^\+?[0-9\s\-()]{7,20}$/.test(phone);
    }
  
    static isValidAge(age) {
      return /^(?:1[01][0-9]|120|[1-9][0-9]?)$/.test(age)
    }
  
    static isValidEmail(email) {
      return /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email);
    }
  
    static isValidImage(img) {
      return /^https?:\/\/.*\.(jpg|jpeg|png|gif|webp|svg)$/i.test(img)
    }
  
    static isValidAddress(address) {
      return /^[\wА-Яа-яЁё\s.,'"/-]{5,100}$/.test(address);
    }
  
    static isValidInput (type, value) {
      switch (type) {
        case 'name':
          return this.isValidName(value);
        case 'phone':
          return this.isValidPhone(value);
        case 'address':
          return this.isValidAddress(value);
        case 'age':
          return this.isValidAge(value);
        case 'imageUrl':
          return this.isValidImage(value);
        default:
          break;
      }
    }
  }

  class ErrorHandler {
    static alertError(message) {
      alert(`Value in inputs - ${message} are invalid!`);
    }
  }