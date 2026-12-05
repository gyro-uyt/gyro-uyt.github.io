---
title: How to authenticate with GitHub using SSH
date: 2026-12-05
section: linux # linux or nixos (groups the sidebar)
topics: [git] # one or more topics
summary: Step-by-Step process to help you push your first commit.
---

So you cloned your repo from github but now confused or wondering how to setup your github connection, follow this tutorial and you'll learn it.

## 1. Setting up local repository

Clone your repo in which you want to work, prefer to clone via SSH.

```bash terminal
$ git clone git@github.com:OWNER/REPOSITORY.git
```

If you already have local repo, check it's remote origin.

```bash terminal
$ git remote -v
> origin git@github.com:OWNER/REPOSITORY.git (fetch)
> origin git@github.com:OWNER/REPOSITORY.git (push)
```

If the output is something like above, then it means remote output is set correctly to ssh.

But if it's output is something like below, then it means repo's remote is set to HTTPS.

```bash terminal
$ git remote -v
> origin https://github.com/OWNER/REPOSITORY.git (fetch)
> origin https://github.com/OWNER/REPOSITORY.git (push)
```

Change your remote's URL from HTTPS to SSH with the git remote set-url command.

```bash terminal
$ git remote set-url origin git@github.com:OWNER/REPOSITORY.git
```

## 2. Setting up git

Check if you have configured you git name and email

```bash terminal
$ git config --global user.name
$ git config --global user.email
```

If these commands returned your name or email then that means you've already configured your name and email.

If they returned nothing or you wish to update the name or email, then do so by running following commands.

```bash terminal
$ git config --global user.name "YOUR_NAME"
$ git config --global user.email "YOUR_EMAIL"
```

## 3. Setting up SSH

::: warn

Be careful with ssh-keys, always remember:

- The .pub file is the public key.
- The file without .pub is the private key.
- Only the public key should be uploaded to GitHub.
- Never share your private key.
  :::

### 3.1 Checking for existing SSH keys

If you have an existing SSH key, you can use that key to authenticate Git operations over SSH. Check your local machine for existing keys, by running.

```bash terminal
$ ls -al ~/.ssh
# Lists the files in your .ssh directory, if they exist
```

By default, the filenames of supported public keys for GitHub are one of the following.

- id_rsa.pub
- id_ecdsa.pub
- id_ed25519.pub

::: note
If you receive an error that ~/.ssh doesn't exist, you do not have an existing SSH key pair in the default location. You can create a new SSH key pair in the next step.
:::
Either generate a new SSH key or upload an existing key.

If you don't have a supported public and private key pair, or don't wish to use any that are available, generate a new SSH key.

If you see an existing public and private key pair listed (for example, id_rsa.pub and id_rsa) that you would like to use to connect to GitHub, you can add the key to the ssh-agent.

### 3.2 Generating a new SSH key

Open Terminal and run the code below, replacing the email used in the example with your GitHub email address.

```bash terminal
$ ssh-keygen -t ed25519 -C "your_email@example.com"
> Generating public/private ALGORITHM key pair.
> Enter a file in which to save the key (/home/YOU/.ssh/id_ALGORITHM):[Press enter]
> Enter passphrase (empty for no passphrase): [Type a passphrase]
> Enter same passphrase again: [Type passphrase again]
```

This creates a new SSH key, using the provided email as a label.

When you're prompted to "Enter a file in which to save the key", you can press <kbd>Enter</kbd> to accept the default file location. Please note that if you created SSH keys previously, ssh-keygen may ask you to rewrite another key, in which case we recommend creating a custom-named SSH key. To do so, type the default file location and replace id_ALGORITHM with your custom key name.

### 3.3 Adding your SSH key to the ssh-agent

Start the ssh-agent in the background.

```bash terminal
$ eval "$(ssh-agent -s)"
> Agent pid 59566
```

Add your SSH private key to the ssh-agent.

If you created your key with a different name, or if you are adding an existing key that has a different name, replace id_ed25519 in the command with the name of your private key file.

```bash terminal
$ ssh-add ~/.ssh/id_ed25519
```

### 3.4 iv. Adding a new SSH key to your Github account

> This is Web browser method

You can add an SSH key and use it for authentication, or commit signing, or both. If you want to use the same SSH key for both authentication and signing, you need to upload it twice.

After adding a new SSH authentication key to your account on [Github](https://github.com), you can reconfigure any local repositories to use SSH.

Copy the SSH public key to your clipboard.

If your SSH public key file has a different name than the example code, modify the filename to match your current setup. When copying your key, don't add any newlines or whitespace.

```bash terminal
$ cat ~/.ssh/id_ed25519.pub
# Then select and copy the contents of the id_ed25519.pub file
# displayed in the terminal to your clipboard
```

Now the browser part:

1. Open github.com in your web browser
2. In the upper-right corner of any page on GitHub, click your profile picture, then click Settings.
3. In the "Access" section of the sidebar, click SSH and GPG keys.
4. Click New SSH key or Add SSH key.
5. In the "Title" field, add a descriptive label for the new key. For example, if you're using a personal laptop, you might call this key "Personal laptop".
6. Select the type of key, either authentication or signing.
7. In the "Key" field, paste your public key.
8. Click Add SSH key.
9. If prompted, confirm access to your account on GitHub.

### 3.5 Testing your SSH connection

1. Open Terminal, enter the following:

```bash terminal
$ ssh -T git@github.com
# Attempts to ssh to GitHub
```

You may see a warning like this:

```bash terminal
> The authenticity of host 'github.com (IP ADDRESS)' can't be established.
> ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU.
> Are you sure you want to continue connecting (yes/no)?
```

2. Verify that the fingerprint in the message you see matches GitHub's public key fingerprint. If it does, then type yes:

```bash terminal
> Hi USERNAME! You've successfully authenticated, but GitHub does not
> provide shell access.
```

3. Verify that the resulting message contains your username.

## Voila, now you have successfully set up your connection.