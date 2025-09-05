import './student-css.css';

function Student(props) {
    return (
        <div>
            <h3 className='Stname'>✨ Student name: {props.name} ✨</h3>
            <h3 className='Stno'>🎉 Student No: {props.no} 🎉</h3>
            <h3 className='Stsec'>💖 Section: {props.section} 💖</h3>
            
            <div className="img-container">
                <span className="emoji-sticker">🌸</span>
                <span className="emoji-sticker-2">🍓</span>
                <img src={props.pic} alt="myPro" className="student-img" />
            </div>
        </div>
    );
}

export default Student;
