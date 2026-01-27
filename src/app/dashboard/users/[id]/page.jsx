import styles from '@/app/ui/dashboard/users/singleUser/singleUser.module.css'
import { fetchUser } from '@/lib/data'
import Image from 'next/image'
import { updateUser } from '@/lib/actions'

const SingleUserPage = async ({ params }) => {
  const { _id } = params;
  let user = await fetchUser(_id)

  if (!user) {
    user = {
      img: '/noavatar.png',
      username: '',
      email: '',
      phone: '',
      address: '',
      isAdmin: false,
      isActive: false,
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.infoContainer}>
        <div className={styles.imgContainer} style={{ position: 'relative', width: '150px', height: '150px' }}>
          <Image src={user.img || '/noavatar.png'} alt={user.username || 'User'} fill style={{ objectFit: 'cover' }} />
        </div>
        <div>{user.username}</div>
      </div>

      <div className={styles.formContainer}>
        <form action={updateUser} className={styles.form}>
          <input type="hidden" name="id" value={user._id} />

          <label>Username</label>
          <input type="text" name="username" placeholder={user.username} defaultValue={user.username} />

          <label>Email</label>
          <input type="email" name="email" placeholder={user.email} defaultValue={user.email} />

          <label>Password</label>
          <input type="password" name="password" placeholder="Leave blank to keep current" />

          <label>Phone</label>
          <input type="text" name="phone" placeholder={user.phone} defaultValue={user.phone} />

          <label>Address</label>
          <textarea name="address" placeholder={user.address} defaultValue={user.address} />

          <label>Is Admin?</label>
          <select name="isAdmin" defaultValue={user.isAdmin.toString()}>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>

          <label>Is Active?</label>
          <select name="isActive" defaultValue={user.isActive.toString()}>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>

          <button type="submit">Update</button>
        </form>
      </div>
    </div>
  )
}

export default SingleUserPage
