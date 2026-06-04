function Gallery(props) {
    return (
        <div>
            <ul className="flex">
                {props.images.map(link => (
                    <li key={link.index}>
                        <img src={link.url} alt={link.name}/>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Gallery;