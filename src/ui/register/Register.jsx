import './register.scss';

const Register = ({ handleSubmit, register, submitForm, errors }) => {
  return (
    <form onSubmit={handleSubmit(submitForm)} className="register-form">
      <div className="register-form__box">
        <label>Ваш пароль:</label>
        <input
          {...register('password')}
          type="password"
          placeholder="Введите ваш пароль"
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>
        <div className="register-form__box">
        <label>Подтверждение пароля:</label>
        <input
          {...register('confirmPassword')}
          type="password" 
          placeholder="Введите ваш номер"
        />
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
      </div>
      <div className="register-form__box">
        <button type="submit">создать</button>
      </div>
    </form>
  );
};

export default Register;