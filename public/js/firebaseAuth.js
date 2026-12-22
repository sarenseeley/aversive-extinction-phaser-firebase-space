// helper functions to enable firebase authorisation

// sign in
firebase.auth().setPersistence(firebase.auth.Auth.Persistence.NONE)
  .then(function() { return firebase.auth().signInAnonymously(); })
  .catch(function(error) { console.log(error.code, error.message); });

// when signed in, get user ID
var uid;  
firebase.auth().onAuthStateChanged(function(user) {
  if (user) {
		uid = user.uid;
		console.log('firebase uid: '+uid);
  } else {
		uid = 'not found';
		console.log('firebase uid not found');
  }
});
