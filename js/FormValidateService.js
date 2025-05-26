class FormValidateService {
  static isValidName(str) {
    if (typeof str == 'string') return true;
    return false;
  }

  static isValidPhone(num) {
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
}