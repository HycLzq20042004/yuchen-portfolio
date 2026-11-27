Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

nodeExe = "D:\node.js\node.exe"
If Not fso.FileExists(nodeExe) Then
  nodeExe = "node"
End If

scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
launcher = fso.BuildPath(scriptDir, "launch-portfolio.mjs")

cmd = """" & nodeExe & """ """ & launcher & """"
sh.Run cmd, 0, False
