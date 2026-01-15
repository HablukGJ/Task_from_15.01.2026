import { useState } from 'react';
import {authService} from "../../services/AuthService.ts";

export default function RegisterPage() {
    const [error, setError] = useState("");
    const [userData, setUserData] = useState({
        username: '',
        password1: '',
        password2: '',
        first_name: '',
        last_name: '',
        email: '',
        role: 'student'
    })
    function handleSubmit() {
        if (userData.username && userData.password1 && userData.password2 && userData.first_name && userData.last_name && userData.email && userData.role) {
            try {
                const resp = authService.register(userData)
                resp.then((data) => {
                    try {
                        if (data.user) {
                            location.replace("/login")
                        }
                    } catch (error) {
                        console.log(error);
                        setError("Не удалось зарегистрироваться!");
                    }
                })
            } catch (error) {
                console.log(error)
                setError("Ошибка сервера! Попробуйте позже")
            }
        } else {
            setError("Заполните все поля");
        }
    }
    return (
        <>
            <main className="bg-blue-100 w-full h-[100vh] flex items-center justify-center font">
                <div className="bg-white w-1/5 p-13 rounded-2xl">
                    <h1 className="text-center text-4xl font-bold mb-5">Регистрация</h1>
                    <label>Имя пользователя</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.username} onChange={(e) => setUserData({...userData, username: e.target.value})}/>
                    <label>Пароль</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.password1} onChange={(e) => setUserData({...userData, password1: e.target.value})}/>
                    <label>Повторите пароль</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.password2} onChange={(e) => setUserData({...userData, password2: e.target.value})}/>
                    <label>Имя</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.first_name} onChange={(e) => setUserData({...userData, first_name: e.target.value})}/>
                    <label>Фамилия</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.last_name} onChange={(e) => setUserData({...userData, last_name: e.target.value})}/>
                    <label>Email</label>
                    <input type="text" className='w-full p-3 rounded-[10px] bg-gray-100 outline-none mb-3'
                           value={userData.email} onChange={(e) => setUserData({...userData, email: e.target.value})}/>
                    <p className='text-gray-400'>*Все поля обязательны к заполнению</p>
                    {error != "" ? <button className="bg-red-500 text-white p-3 rounded-[10px] w-full hover:cursor-pointer active:bg-red-600 mt-10" onClick={handleSubmit}>{error}</button> :
                        <button className="bg-blue-500 p-3 rounded-[10px] text-white mt-10 w-full hover:cursor-pointer active:bg-blue-600"
                                onClick={handleSubmit}>Зарегистрироваться</button>}
                    <h1 className="text-center text-blue-400 mt-2 hover:cursor-pointer" onClick={() => {location.replace("/login")}}>Уже есть аккаунт? Войти</h1>
                </div>
            </main>
        </>
    )
}