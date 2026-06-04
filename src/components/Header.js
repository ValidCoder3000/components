import Button from './Button';
import Nav from './Nav';

function Header(props) {
    return (   
        <header>
            <h1>GarconLogic</h1>
            <Nav navLinks={props.navLinks}/>
            {/* <Button className={props.text[1].className} buttonText={props.text[1].text}/> */}
        </header>
    );
}

export default Header;