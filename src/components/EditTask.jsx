import React, { useState } from "react";


export default function EditTask({ task, setIsEditing, onUpdateTodo }) {
    const [owner, setOwner] = useState(task.owner); // Новый параметр "чья задача"
    const [type, setType] = useState(task.type);
    const [text, setText] = useState(task.text);
    const [dueDate, setDueDate] = useState(task.dueDate);
    const [timeReq, setTimeReq] = useState(task.timeReq);
    const [time, setTime] = useState(task.time);
    const [repeat, setRepeat] = useState(task.repeat);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Создание задачи
        const newTask = {
            ...task,
            owner,
            type,
            text,
            time,
            timeReq,
            dueDate: dueDate ? new Date(dueDate).getTime() : null,
            repeat: dueDate ? repeat : false, // Повтор доступен только при наличии dueDate
        };

        await onUpdateTodo(newTask)

        setOwner("Для всех");
        setType("задача");
        setText("");
        setDueDate(null);
        setRepeat(false);
        setIsEditing(false)
    };

    return (
        <div className="task-modal" onClick={() => setIsEditing(false)}>
            <form className="add-task-form" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
                <h2 className="add-task-title">Добавить задачу</h2>

                <div className="form-group">
                    <label htmlFor="owner">Чья задача:</label>
                    <select
                        id="owner"
                        value={owner}
                        onChange={(e) => setOwner(e.target.value)}
                        className="form-input"
                    >
                        <option value="Для всех">Для всех</option>
                        <option value="Делайла">Делайла</option>
                        <option value="Матвей">Матвей</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="type">Тип задачи:</label>
                    <select
                        id="type"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="form-input"
                    >
                        <option value="задача">Задача</option>
                        <option value="постоянный расход">Постоянный расход</option>
                        <option value="покупки">Покупки</option>
                        <option value="ремонт">Ремонт</option>
                        <option value="ступро">СТУПРО</option>

                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="text">Сообщение:</label>
                    <input
                        type="text"
                        id="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        required
                        className="form-input"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="dueDate">Дата выполнения (optional):</label>
                    <input
                        type="date"
                        id="dueDate"
                        value={dueDate ? new Date(dueDate).toISOString().split("T")[0] : ""} // Преобразование в формат YYYY-MM-DD
                        onChange={(e) => setDueDate(e.target.value)}
                        className="form-input"
                    />
                </div>

                {dueDate && (
                    <div className="form-group">
                        <label htmlFor="repeat">
                            Повторять:
                            <input
                                type="checkbox"
                                id="repeat"
                                checked={repeat}
                                onChange={(e) => setRepeat(e.target.checked)}
                                className="form-checkbox"
                            />
                        </label>
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="timeReq">
                        Установить время:
                        <input
                            type="checkbox"
                            id="timeReq"
                            checked={timeReq}
                            onChange={(e) => setTimeReq(e.target.checked)}
                            className="form-checkbox"
                        />
                    </label>

                </div>

                {(timeReq || time)&& (
                    <div className="form-group">
                        <label htmlFor="time">Время выполнения:</label>
                        <input
                            type="time"
                            id="time"
                            name="time"
                            value={task.time}
                            onChange={(e) => setTime(e.target.value)}
                            required />
                    </div>
                )}

                <button type="submit" className="submit-button">
                    Изменить задачу
                </button>
            </form>
        </div>
    );
};

