import { Component } from "react";
import axios from "axios";
import testImage from "../validations";

export default class CreatePost extends Component {
    
    constructor(props) {
        super(props);
        
        this.onChangeName = this.onChangeName.bind(this);
        this.onChangeCaption = this.onChangeCaption.bind(this);
        this.onChangeUrl = this.onChangeUrl.bind(this);
        this.onSubmit = this.onSubmit.bind(this);

        this.state = {
            name: "",
            caption: "",
            url: "",
            isValidUrl: true,
            isValidName: true,
            isValidCaption: true,
        };
    }

    componentDidMount() {
        this.setState({
            name: "",
            caption: "",
            url: "",
        });
    }

    onChangeName(e) {
        this.setState({
            name: e.target.value,
            isValidName: this.state.name.length >= 2 && this.state.name.length <= 20
        });
    }

    onChangeCaption(e) {
        this.setState({
            caption: e.target.value,
            isValidCaption: this.state.caption.length >= 1 && this.state.caption.length <= 500
        });
    }

    onChangeUrl(e) {
        this.setState({
            url: e.target.value,
        });
    }

    onSubmit(e) {
        e.preventDefault();

        this.setState({
            isValidName: this.state.name.length >= 2 && this.state.name.length <= 20,
            isValidCaption: this.state.caption.length >= 1 && this.state.caption.length <= 500
        },() => {
        testImage(this.state.url)
        .then(result => {
            if (result === "success") {
                this.setState({isValidUrl: true});
                if (this.state.isValidName && this.state.isValidCaption){
                    const newPost = {
                        name: this.state.name,
                        caption: this.state.caption,
                        url: this.state.url,
                    };
            
                    console.log(newPost);
            
                    axios.post("https://secure-forest-70385.herokuapp.com/memes", newPost)
                    .then(response => {
                        if (response.status === 200) {
                            console.log(response.data);
                            alert("Post added.")
                            window.location = '/';
                        }
                        else if(response.status === 409) {
                            console.log("Duplicate Post not allowed.");
                        }
                    })
                    .catch(err => console.log(err));
                }
            }
            else {
                this.setState({
                    isValidUrl: false,
                });
            }
        })
        .catch(err => {
            console.log(err);
            this.setState({
                isValidUrl: false,
            });
        });});

    }

    render() {
        return (
            <div className="container">
                <h3>Create Post</h3>
                <form onSubmit={this.onSubmit}>
                    <div className="form-group">
                        <label>Name: </label>
                        <input type="text" className="form-control" value={this.state.name} onChange={this.onChangeName}/>
                        { !this.state.isValidName && <div style={{"color": "#C70039"}}>Name must be 2-20 characters long</div> }
                    </div>
                    <div className="form-group">
                        <label>Caption: </label>
                        <input type="text" className="form-control" value={this.state.caption} onChange={this.onChangeCaption}/>
                        <div style={ !this.state.isValidCaption ? { "color" : "#C70039" }: {}}>{ this.state.caption.length } / 500</div>
                    </div>
                    <div className="form-group">
                        <label>Url: </label>
                        <input type="text" className="form-control" value={this.state.url} onChange={this.onChangeUrl}/>
                        { !this.state.isValidUrl && <div style={{"color": "#C70039"}}>Url provided is not a image url.</div>}
                    </div>
                    <div className="form-group">
                        <label>Preview Image: </label>
                        <img src={this.state.url.length == 0 ? "https://breakthrough.org/wp-content/uploads/2018/10/default-placeholder-image.png" : this.state.url} width="80%"/>
                    </div>
                    <div className="form-group">
                        <input type="submit" className="btn btn-primary my-button" value="Post" onSubmit={this.onSubmit}/>
                    </div>
                </form>
            </div>
        );
    }

}