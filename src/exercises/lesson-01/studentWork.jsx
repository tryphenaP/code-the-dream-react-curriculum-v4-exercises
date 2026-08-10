//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  const name = 'Tryphena Pasupathy';
  const age = '33'; // Age was not provided
  const hobbies = [
    'Knitting',
    'Baking',
    'Arts & Craft using reuseable products',
  ];

  return (
    <div>
      <h1>About {name}</h1>
      <p>
        Hi. I am Tryphena, an engineer and a mom of 2 who is currently pursuing
        a MS in Computer Science. I am {age} years old.
      </p>
      <h2>Hobbies</h2>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}
