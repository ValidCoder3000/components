import Button from "./Button";
function Footer(props){
    return(
        <>
            <h2>CopyRight 2026</h2>
            <Button className={props.text[2].className} text={props.text[2].text}/>
        </>
    );
}

export default Footer;