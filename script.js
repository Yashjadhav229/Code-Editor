class CodeEditor{
    constructor(){
        this.editor=null;
        this.currentLanguage='html';
        this.init();
    }
    init(){
        this.setupEditor();
        this.setupEventListeners();
        this.loadSampleCode();
    }
    setupEditor(){
        const modeMap={'html':'xml','css':'css','javascript':'javascript','java':'text/x-java','c':'text/x-csrc','python':'python'};
        this.editor=CodeMirror.fromTextArea(document.getElementById('codeEditor'),{
            lineNumbers:true,mode:modeMap[this.currentLanguage],theme:'monokai',
            autoCloseBrackets:true,matchBrackets:true,indentUnit:4,
            indentWithTabs:false,lineWrapping:true});
    }
    setupEventListeners(){
        document.getElementById('language').addEventListener('change',e=>{
            this.changeLanguage(e.target.value);
        });
        document.getElementById('runBtn').addEventListener('click',()=>{
            this.runCode();
        });
        document.getElementById('clearBtn').addEventListener('click',()=>{
            this.clearOutput();
        });
        document.getElementById('downloadBtn').addEventListener('click',()=>{
            this.downloadCode();
        });
    }
    changeLanguage(lang){
        this.currentLanguage=lang;
        const modeMap={'html':'xml','css':'css','javascript':'javascript','java':'text/x-java','c':'text/x-csrc','python':'python'};
        this.editor.setOption('mode',modeMap[lang]);
        this.loadSampleCode();
    }
    loadSampleCode(){
        const samples={
            html:`<!DOCTYPE html>
<html>
<head>
<title>Sample</title>
</head>
<body>
<h1>Hello World</h1>
</body>
</html>`,
            css:`body{background:#111;color:#fff;}`,
            javascript:`console.log("Hello World");`,
            java:`public class Main{public static void main(String[]a){System.out.println("Hello World");}}`,
            c:`#include <stdio.h>
int main(){printf("Hello World");return 0;}`,
            python:`print("Hello World")`
        };
        this.editor.setValue(samples[this.currentLanguage]);
    }
    runCode(){
        const code=this.editor.getValue();
        const output=document.getElementById('output');
        output.textContent='';
        try{
            if(this.currentLanguage==='html' || this.currentLanguage==='css' || this.currentLanguage==='javascript'){
                const iframe=document.createElement('iframe');
                iframe.style.width='100%';
                iframe.style.height='100%';
                document.getElementById('output').innerHTML='';
                document.getElementById('output').appendChild(iframe);
                const doc=iframe.contentDocument||iframe.contentWindow.document;
                doc.open();
                doc.write(code);
                doc.close();
            }else{
                output.textContent='(Simulation) Output: \n' + code;
            }
        }catch(err){output.textContent='Error: '+err.message;}
    }
    clearOutput(){
        document.getElementById('output').textContent='';
    }
    downloadCode(){
        const code=this.editor.getValue();
        const blob=new Blob([code],{type:'text/plain'});
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob);
        a.download=this.currentLanguage+'_code.txt';
        a.click();
    }
}

document.addEventListener('DOMContentLoaded',()=>{
    new CodeEditor();
});
