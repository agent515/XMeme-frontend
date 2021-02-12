import { Component } from "react";
import axios from "axios";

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
            url: ""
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
        });
    }

    onChangeCaption(e) {
        this.setState({
            caption: e.target.value,
        });
    }

    onChangeUrl(e) {
        this.setState({
            url: e.target.value,
        });
    }

    onSubmit(e) {
        e.preventDefault();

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

    render() {
        return (
            <div className="container">
                <h3>Create Post</h3>
                <form onSubmit={this.onSubmit}>
                    <div className="form-group">
                        <label>Name: </label>
                        <input type="text" className="form-control" value={this.state.user} onChange={this.onChangeName}/>
                    </div>
                    <div className="form-group">
                        <label>Caption: </label>
                        <input type="text" className="form-control" value={this.state.caption} onChange={this.onChangeCaption}/>
                    </div>
                    <div className="form-group">
                        <label>Url: </label>
                        <input type="text" className="form-control" value={this.state.url} onChange={this.onChangeUrl}/>
                    </div>
                    <div className="form-group">
                        <input type="submit" className="btn btn-primary my-button" value="Post" onSubmit={this.onSubmit}/>
                    </div>
                </form>
            </div>
        );
    }

}