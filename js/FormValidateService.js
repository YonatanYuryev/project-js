class FormValidateService {
  static isValidName(str) {
    if (typeof str == 'string') return true;
    return false;
  }

  static isValidPhone(num) {
    if (typeof num == 'number') return true;
    return false;
  }

  static isValidAge(num) {
    if (typeof num == 'number') return true;
    return false;
  }

  static isValidEmail(str) {
    if (typeof str == 'string') return true;
    return false;
  }

  static isValidImage(str) {
    if (typeof str == 'string') return true;
    return false;
  }

  static isValidAddress(str) {
    if (typeof str == 'string') return true;
    return false;
  }

  static isValidInput (type, value) {
    switch (type) {
      case 'name':
        return this.isValidName(value);
        break;
      case 'phone':
        return this.isValidPhone(value);
        break;
      case 'address':
        return this.isValidAddress(value);
        break;
      case 'age':
        return this.isValidAge(value);
        break;
      case 'imageUrl':
        return this.isValidImage(value);
        break;
      default:
        break;
    }
  }
}
