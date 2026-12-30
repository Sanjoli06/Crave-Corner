"use client"
import classes from './image-picker.module.css';
import {useRef, useState} from "react";
import Image from "next/image";

export default function ImagePicker ({label,name}){
    const [pickedImage, setPickedImage] = useState();
    const imageInput = useRef();
    function handlePickClick(){
        imageInput.current.click();
    }
    function handleImageChange(e){
        const file = e.target.files[0];

        if(!file){
            setPickedImage(null);
            return;
        }

        // why onload is written before reading?
        //
        //     Because onload = ... doesn't run anything. It only tells the reader what to do later, when the reading is finished.
        //
        // Think of ordering food by phone:
        //
        //     You give your number: "Call me when it's ready." → onload = ...
        // The kitchen starts cooking. → readAsDataURL(file)
        // The food is ready, so they call you. → the onload function runs
        //
        // You give your number before the cooking starts, so they can reach you when it's done.

        const fileReader = new FileReader();
        fileReader.onload=()=>{
            setPickedImage(fileReader.result);
        }
        fileReader.readAsDataURL(file);
    }
    return (
        <div className={classes.picker}>
            <label htmlFor={name}>{label}</label>
            <div className={classes.controls}>
                <div className={classes.preview}>
                    {!pickedImage && <p>No image picked yet!</p>}
                    {pickedImage && <Image
                        src={pickedImage}
                        alt="The image selected by the user"
                        fill />
                    }
                </div>
                <input
                    className={classes.input}
                    type="file"
                    id={name}
                    accept="image/png , image/jpeg"
                    name={name}
                    ref={imageInput}
                    onChange={handleImageChange}
                    required
                />
                <button className={classes.button} type="button" onClick={handlePickClick}>Pick an Image</button>
            </div>
        </div>
    )
}