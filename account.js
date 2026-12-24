(() => {
  const get = id => document.getElementById(id);
  const link = get('accountLink'), dialog = get('account');
  const say = message => get('notice').textContent = message;
  link.onclick = event => { event.preventDefault(); dialog.showModal(); };
  get('dismiss').onclick = () => dialog.close();
  dialog.onclose = () => { get('pass').value = ''; };
  try {
    if (typeof firebaseConfig === 'undefined' || !firebaseConfig.apiKey || !firebaseConfig.appId || !firebaseConfig.projectId)
      return say('Website owner: config.js mein Firebase web config add karein.');
    

    const profile = user => db.collection('users').doc(user.uid);
    let signup = false;
    function mode(create) {
      signup = create;
      get('resetPass').hidden = create;
      get('pass').minLength = create ? 6 : 1;
      get('pass').value = '';
      get('nameRow').hidden = !create;
      get('customer').required = create;
      get('pass').autocomplete = create ? 'new-password' : 'current-password';
      get('accountTitle').textContent = get('submitAuth').textContent = create ? 'Create account' : 'Log in';
      get('switchMode').textContent = create ? 'Back to login' : 'Create account';
      say('');
    }
    get('switchMode').onclick = () => mode(!signup);
    get("resetPass").onclick = async () => {
      const email = get("mail").value.trim();
      if (!email || !get("mail").checkValidity()) return say("Enter your email first.");
      try {
        await auth.sendPasswordResetEmail(email);
        say("If your email is registered, check your inbox for a reset link.");
      } catch { say("Could not send a reset link. Check your connection and retry."); }
    };
    function display(name) {
      link.textContent = name || 'My account';
      get('nickname').value = name;
    }
    auth.onAuthStateChanged(user => {
      loadBag(user ? user.uid : "guest");
      get("preview").hidden = Boolean(user);
      link.onclick = event => { event.preventDefault(); dialog.showModal(); };
      const store = get('store');
      if (user && dialog.open) dialog.close();
      store.hidden = !user;
      document.body.classList.toggle('locked', !user);
      get('dismiss').hidden = !user;
      if (!user) {
        store.querySelectorAll('dialog[open]').forEach(item => item.close());
        if (dialog.matches(':modal')) dialog.close();
        if (!dialog.open) dialog.show();
      }
      get('credentials').reset();
      get('credentials').hidden = !!user;
      get('member').hidden = !user;
      get('identity').textContent = user?.email || '';
      mode(false);
      if (!user) { link.textContent = 'Login'; get('nickname').value = ''; return; }
      get('accountTitle').textContent = 'My account';
      display(user.displayName || '');
      say('Signed in');
      profile(user).get().then(doc => {
        if (auth.currentUser === user && doc.exists && get('nickname').value === (user.displayName || '') && !get('profileForm').querySelector('button').disabled)
          display(doc.data().name);
      }).catch(() => {
        if (auth.currentUser === user) say('Signed in. Profile read failed. Check Firestore rules.');
      });
    }, error => say(error.message));
    async function save(user, name) {
      display(name);
      say('Saving profile…');
      const button = get('profileForm').querySelector('button');
      button.disabled = true;
      const pending = setTimeout(() => {
        if (auth.currentUser === user) say('Signed in. Profile sync pending. Check your internet connection.');
      }, 8000);
      try {
        await profile(user).set({name});
        if (auth.currentUser === user) await user.updateProfile({displayName:name});
        if (auth.currentUser === user) say('Profile saved');
      } catch (error) {
        if (auth.currentUser === user) say('Signed in. Profile sync failed. '+error.code);
      } finally {
        clearTimeout(pending);
        button.disabled = false;
      }
    }
    get('credentials').onsubmit = async event => {
      event.preventDefault();
      const email = get('mail').value.trim(), password = get('pass').value;
      const name = get('customer').value.trim();
      if (signup && !name) return say('Enter your name');
      get('submitAuth').disabled = get('switchMode').disabled = true;
      say('Please wait…');
      try {
        if (signup) {
          const result = await auth.createUserWithEmailAndPassword(email,password);
          if (auth.currentUser === result.user) void save(result.user,name);
        } else await auth.signInWithEmailAndPassword(email,password);
      } catch (error) {
        const messages = {
          'auth/network-request-failed':'Connection failed. Check your internet and retry.',
          'auth/invalid-credential':'Check your email and password.',
          'auth/email-already-in-use':'Account already exists. Choose Back to login.',
          'auth/operation-not-allowed':'Enable Email/Password in Firebase Authentication.'
        };
        say(messages[error.code] || error.message);
      }
      finally { get('submitAuth').disabled = get('switchMode').disabled = false; }
    };
    get('profileForm').onsubmit = event => {
      event.preventDefault();
      const name = get('nickname').value.trim();
      if (name) save(auth.currentUser,name);
      else say('Enter your name');
    };
    get('exitAccount').onclick = () => auth.signOut().catch(error => say(error.message));
  } catch (error) { say(error.message); }
})();
