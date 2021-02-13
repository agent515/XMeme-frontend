import { Component } from "react";
import axios from "axios";
import testImage from "../validations";
export default class EditPost extends Component {
    
    constructor(props) {
        super(props);
        
        this.onChangeCaption = this.onChangeCaption.bind(this);
        this.onChangeUrl = this.onChangeUrl.bind(this);
        this.onSubmit = this.onSubmit.bind(this);

        this.state = {
            name: "",
            caption: "",
            url: "",
            isValidCaption: true,
            isValidUrl: true,
        };
    }

    componentDidMount() {
        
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

    onChangeCaption(e) {
        this.setState({
            caption: e.target.value,
            isValidCaption: this.state.caption.length >= 1 && this.state.caption.length <= 300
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
            isValidCaption: this.state.caption.length >= 1 && this.state.caption.length <= 300
        },() => {
        testImage(this.state.url)
        .then(result => {
            if (result === "success") {
                this.setState({isValidUrl: true});
                if (this.state.isValidCaption){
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
                <h3>Edit Post</h3>
                <form onSubmit={this.onSubmit}>
                    <div className="form-group">
                        <label>Name: </label>
                        <input type="text" className="form-control" value={this.state.name} readOnly/>
                    </div>
                    <div className="form-group">
                        <label>Caption: </label>
                        <input type="text" className="form-control" value={this.state.caption} onChange={this.onChangeCaption}/>
                        <div style={ !this.state.isValidCaption ? { "color" : "#C70039" }: {}}>{ this.state.caption.length } / 300</div>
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
                        <input type="submit" className="btn btn-primary my-button" value="Save" onSubmit={this.onSubmit}/>
                    </div>
                </form>
            </div>
        );
    }

}