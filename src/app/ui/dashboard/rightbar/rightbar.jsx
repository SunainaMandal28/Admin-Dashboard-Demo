"use client"
import {MdPlayCircleFilled, MdReadMore } from 'react-icons/md'
import styles from './rightbar.module.css'
import Image from 'next/image'

const Rightbar = () => {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.bgContainer}>
          <Image src="/Available.png" alt="" fill className={styles.bg}/>
        </div>
        <div className={styles.texts}>
          <span className={styles.notification}>🤩Available Now</span>
          <h3 className={styles.title}>How to use the new version of the admin Dashboard ?</h3>
          <span className={styles.subtitle}> Takes few minutes to learn</span>
          <p className={styles.desc}> An admin dashboard is used to manage, monitor, and control the core activities 
            of an application from a single place.
             </p>
          <button className={styles.button}>
            <MdPlayCircleFilled/>
            Watch
          </button>
        </div>
      </div>
      <div className={styles.item}>
        <div className={styles.bgContainer}>
          <Image src="/Rocket.png" alt="" fill  className={styles.bg}/>
        </div>
        <div className={styles.texts}>
          <span className={styles.notification}>🔥Coming Soon</span>
          <h3 className={styles.title}>New Server actions are available, partial pre-rendering is coming</h3>
          <span className={styles.subtitle}> Boost Your productivity</span>
          <p className={styles.desc}> By using an admin dashboard, an admin can quickly understand what is happening in the system,
             make informed decisions, and take actions like adding 
          </p>
          <button className={styles.button}>
            <MdReadMore/>
            Learn
          </button>
        </div>
      </div>
    </div>
  )
}

export default Rightbar
