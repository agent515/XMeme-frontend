import { Component } from "react";
import axios from "axios";
import "../index.css";
import { FaEarlybirds } from "@react-icons/all-files/fa/FaEarlybirds";
import CreatePost from "./create-post.component";
import EditPost from "./edit-post.component";
import { FiEdit2 } from "@react-icons/all-files/fi/FiEdit2";
import { RiDeleteBin6Line } from "@react-icons/all-files/ri/RiDeleteBin6Line";

const Post = (props) => {
    return (
        <div className="post shadow p-3 mb-5 bg-white rounded">
            <div className="post-header">
                <span className="post-name">@{props.post.name}</span>
                <div className="options">
                    <a className="my-link" title="edit"><FiEdit2 className="align-bottom" data-toggle="modal" data-target={`#edit${props.post.id}`}/></a>&nbsp; 
                    <span className="align-bottom" style={{ fontWeight:"20px", fontSize:"large" }}>|</span>&nbsp;
                    <a className="my-link" title="delete"><RiDeleteBin6Line className="align-bottom my-link" data-toggle="modal" data-target={`#delete${props.post.id}`}/></a>
                    
                    <EditPostComponent id={props.post.id}/>
                    <DeletePostComponent id={props.post.id}/>
                </div>
            </div>
            <img width="100%" src={props.post.url} />
            <p className="post-caption">
                <span className="post-name">{props.post.name}</span>: {props.post.caption}
            </p>
        </div>
    );
}

const CreatePostComponent = (props) => {
    return (
    <div className="modal fade" id="createModalCenter" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
            <div className="modal-content">
                <div className="modal-body">
                    <CreatePost />
                </div>
            </div>
        </div>
    </div>);
}

function deletePost(id) {
    return axios.delete("https://secure-forest-70385.herokuapp.com/memes/"+id)
    .then(response => {
        if (response.status === 200) {
            alert("Post deleted.")
        }
        else {
            console.log(response);
        }
        window.location ='/';
    })
    .catch(err => console.log(err));
}

const EditPostComponent = (props) => {
    return (
    <div className="modal fade" id={`edit${props.id}`} tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
            <div className="modal-content">
                <div className="modal-body">
                    <EditPost id={props.id}/>
                </div>
            </div>
        </div>
    </div>);
}

const DeletePostComponent = (props) => {
    return (
    <div className="modal fade" id={`delete${props.id}`} tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable" role="document">
            <div className="modal-content">
                <div className="modal-body">
                    Are you sure want to delete this post?
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-danger" onClick={() => deletePost(props.id)}>Delete</button>
                </div>
            </div>
        </div>

    </div>);
}

export default class PostList extends Component {

    constructor(props) {
        super(props);

        this.state = {
            posts: [],
        }
    }

    componentDidMount() {
        axios.get("https://secure-forest-70385.herokuapp.com/memes")
        .then(response => {
            if (response.status == 200 && response.data.length > 0) {
                this.setState({
                    posts: response.data,
                })
            }
        })
        .catch(err => console.log(err));
    }

    postList() {
        return this.state.posts.map(post => <Post key={post.id} post={post} />)
    }

    render() {
        return (
            <div className="container">
                <button type="button" title="New Post" className="fab shadow p-3" data-toggle="modal" data-target="#createModalCenter">
                    <FaEarlybirds size={25}/>
                </button>
                <div className="post-list">
                    { this.postList() }
                </div>
                { CreatePostComponent() }
            </div>
        );
    }
}