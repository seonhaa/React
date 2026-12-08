// App.jsx
import './App.css';
import { useState } from 'react';
import MyButton from './components/MyButton';
import AboutPage from './components/AboutPage';
import ShoppingList from './components/ShoppingList';
import UseStateButton from './components/UseState_Button';
import UserProfile from './components/UserProfile';

const user = {
  name: 'Hwang Seonha',
  imageUrl:
    '/Users/seonha/Desktop/React/Personal_React_Study/src/assets/react.svga',
  imageSize: 90,
};

{
  /* 목록 렌더링 */
}
const products = [
  { title: 'Apple', id: 1, isFruit: true },
  { title: 'Banana', id: 2, isFruit: true },
  { title: 'Cabbage', id: 3, isFruit: false },
];

const listItems = products.map((p) => <li key={p.id}>{p.title}</li>);

export default function App() {
  const [name, setName] = useState('황선하');
  const [age, setAge] = useState(25);
  return (
    // <> </> = div처럼 JSX들을 묶어주지만, 실제 HTML 태그는 생성하지 않는 묶음(Fragment)
    <>
      <h1>1. React 기본형 && Component 사용법</h1>
      <hr />
      <MyButton />
      <AboutPage />

      <h1>2. 데이터 표시</h1>
      <hr />
      <h2>{user.name}</h2>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize,
        }}
      />

      <h1>3. 목록 렌더링</h1>
      <hr />
      <ul>{listItems}</ul>
      <ShoppingList />

      <h1>4. Event</h1>
      <MyButton />

      <h1>5. useState</h1>
      <p>useState: 특정 정보를 "기억"하고 표시 해야 하는 경우 사용한다.</p>
      <UseStateButton />
      <hr />
      <hr />
      <hr />

      <h3>이름 나이 바꾸기</h3>
      <UserProfile name={name} age={age} />
      <button onClick={() => setName('홍길동')}>이름 변경</button>
      <button onClick={() => setAge(age + 1)}>나이 +1</button>

      <hr />
      <hr />
      <hr />
    </>
  );
}
