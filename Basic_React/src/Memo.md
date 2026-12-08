# JSX: JavaScript 안에서 HTML처럼 UI를 작성할 수 있게 만든 문법

## if-else

- React는 조건문 작성하기 위한 특별한 구문 없음.

let content;

### if-else

if (isLoggedIn) {
content = <AdminPage />;
} else {
content = <UserPage />;
}
return (
{

<div>
    {content}
</div>
}
)

### 조건 ?연산자

  <div>
    {isLoggedIn ? (<AdminPage />) : (<UserPage/>)}
  </div>

\*/
