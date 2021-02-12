import { Component } from "react";
import axios from "axios";

export default class EditPost extends Component {
    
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
        console.log(this.props);
        
        axios.get("https://secure-forest-70385.herokuapp.com/memes/"+ this.props.id)
        .then(response=>{
            if (response.status === 200) {
                this.setState({
                    name: response.data.name,
                    caption: response.data.caption,
                    url: response.data.url
                });
            }
            else {
                console.log(response);
            }
        })
        .catch(err => console.log(err));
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

        const updatePost = {
            caption: this.state.caption,
            url: this.state.url,
        };


        axios.patch("https://secure-forest-70385.herokuapp.com/memes/"+this.props.id, updatePost)
        .then(response => {
            if (response.status === 200) {
                console.log(response.data);
                alert("Post updated.")
                window.location = '/';
            }
            else if(response.status === 404) {
                console.log("Post not found.");
            }
        })
        .catch(err => console.log(err));
    }

    render() {
        return (
            <div className="container">
                <h3>Edit Post</h3>
                <form onSubmit={this.onSubmit}>
                    <div className="form-group">
                        <label>Name: </label>
                        <input type="text" className="form-control" value={this.state.name} readOnly/>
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
                        <input type="submit" className="btn btn-primary my-button" value="Save" onSubmit={this.onSubmit}/>
                    </div>
                </form>
            </div>
        );
    }

}