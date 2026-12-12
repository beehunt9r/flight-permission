export const checklist = ['Готова к новым впечатлениям','Обещаю наслаждаться моментом','Готова узнать свой подарок'];
export const canAdvance = (stage, checks) => stage < 3 && (stage !== 2 || checklist.every((_, i) => checks[i] === true));
